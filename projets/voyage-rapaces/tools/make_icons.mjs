// Génère les icônes PNG à partir du dessin de Milo. Usage : node tools/make_icons.mjs (serveur local sur :8765)
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const b = await chromium.launch();
const p = await b.newPage({ viewport: { width: 512, height: 512 } });
await p.goto('http://localhost:8765/tools/galerie.html');
for (const [name, size, pad] of [['icon-192', 192, 0.08], ['icon-512', 512, 0.08], ['icon-maskable-512', 512, 0.2]]) {
  await p.setViewportSize({ width: size, height: size });
  await p.evaluate(async ([size, pad]) => {
    const { miloSVG } = await import('../js/art.js'); const { ANIMALS } = await import('../js/data/animals.js');
    document.body.innerHTML = `<div style="width:${size}px;height:${size}px;background:radial-gradient(circle at 50% 35%,#e9f6ee,#9fd3b4);display:flex;align-items:center;justify-content:center;border-radius:${pad > .1 ? 0 : size * .22}px"><div style="width:${size * (1 - 2 * pad)}px">${miloSVG(ANIMALS)}</div></div>`;
    document.head.querySelectorAll('style').forEach(s => s.remove());
    document.body.style.cssText = 'margin:0;display:block;background:transparent';
  }, [size, pad]);
  await p.locator('body > div').screenshot({ path: `icons/${name}.png`, omitBackground: true });
}
await b.close();
