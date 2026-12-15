// Point d'entrée de l'application.
import { load, state } from './state.js';
import { render } from './ui.js';
import './session.js';
import './games/calc.js';
import './games/dict.js';
import './screens.js';
import './parent.js';
import { unlockAudio } from './audio.js';

load();
document.addEventListener('pointerdown', unlockAudio, { once: true });

const start = state.profile.name ? 'home' : 'welcome';
history.replaceState({ screen: start, params: {} }, '');
render(start, {});

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('./sw.js').catch((e) => console.warn('Service worker', e));
}
