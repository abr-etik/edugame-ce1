// Mini-jeux de calcul : le Piqué du faucon (de tête), le Nid mystère (nombre manquant),
// l'Atelier des colonnes (calcul posé avec retenues).

import { h, wait } from '../ui.js';
import { numpad } from '../keyboard.js';
import { registerGame, feedbackGood, praise } from '../session.js';
import { explain, digits } from '../calcgen.js';
import { speak, sfx, buzz } from '../audio.js';
import { state } from '../state.js';

const OPWORD = { '+': 'plus', '−': 'moins', '×': 'fois' };
export const sayCalc = (q) => q.op === '½' ? `la moitié de ${q.a}` : `${q.a} ${OPWORD[q.op]} ${q.b}`;
const UNIT = ['unités', 'dizaines', 'centaines', 'milliers'];
const UNIT1 = ['unité', 'dizaine', 'centaine', 'millier'];
const UNIT_LETTER = ['u', 'd', 'c', 'm'];

function speakBtn(text) {
  return h('button', { class: 'icon-btn speak', 'aria-label': 'Écouter', onclick: () => speak(text) }, '🔊');
}

// ---------- 1. Le Piqué du faucon : calcul de tête ----------
function answerBox() {
  const el = h('span', { class: 'answer' }, h('span', { class: 'ans-text' }), h('span', { class: 'caret' }));
  let v = '';
  return {
    el, get value() { return v; },
    set(x) { v = x; el.firstChild.textContent = v; },
    add(d) { if (v.length < 4) this.set(v + d); },
    back() { this.set(v.slice(0, -1)); },
  };
}

function mentalLike(area, item, { done }, isNid) {
  const q = item.data;
  const box = answerBox();
  const expected = isNid ? q[q.hole] : q.ans;
  const egg = h('span', { class: 'egg' }, '🥚');
  let expr;
  if (isNid) {
    const parts = { a: String(q.a), b: String(q.b) };
    const hole = h('span', { class: 'nid-hole' }, egg, box.el);
    expr = h('div', { class: 'expr' }, q.hole === 'a' ? hole : parts.a, ` ${q.op} `, q.hole === 'b' ? hole : parts.b, ' = ', String(q.ans));
  } else {
    expr = q.op === '½'
      ? h('div', { class: 'expr' }, `La moitié de ${q.a} = `, box.el)
      : h('div', { class: 'expr' }, `${q.a} ${q.op} ${q.b} = `, box.el);
  }
  const msg = h('div', { class: 'msg' });
  const scene = h('div', { class: 'sky-scene' + (isNid ? ' nest' : '') },
    h('span', { class: 'falcon' }, isNid ? '🪺' : '🦅'), h('span', { class: 'cloud' }, '☁️'));
  let phase = 'answer', errors = 0;
  const pad = numpad({
    onDigit: (d) => { box.add(d); msg.textContent = ''; },
    onBack: () => box.back(),
    onEnter: async () => {
      if (!box.value) return;
      const v = +box.value;
      if (phase === 'answer') {
        if (v === expected) {
          sfx.good(); buzz(20);
          scene.classList.add('win');
          if (isNid) egg.textContent = '🐣';
          expr.classList.add('good');
          msg.textContent = '🪶 ' + praise();
          speak(msg.textContent.slice(2));
          await wait(900);
          done({ ok: true });
        } else {
          errors++;
          sfx.soft(); buzz(60);
          expr.classList.add('shake'); setTimeout(() => expr.classList.remove('shake'), 500);
          phase = 'copy';
          const ex = isNid ? `Il fallait ${expected}, car ${q.a} ${q.op} ${q.b} = ${q.ans}.` : explain(q);
          msg.innerHTML = '';
          msg.append(h('div', { class: 'explain' }, '💡 ' + ex), h('div', { class: 'copy-hint' }, `Écris la bonne réponse : ${expected}`));
          speak(ex.replace(/−/g, 'moins').replace(/×/g, 'fois'));
          box.set('');
        }
      } else {
        if (v === expected) { sfx.good(); expr.classList.add('good'); await wait(600); done({ ok: false }); }
        else { sfx.soft(); box.set(''); }
      }
    },
  });
  area.append(h('div', { class: 'calc-game' }, scene,
    h('div', { class: 'expr-row' }, expr, speakBtn(sayCalc(q) + (isNid ? '' : ' égale combien ?'))), msg, pad));
}

registerGame('mental', (area, item, ctx) => mentalLike(area, item, ctx, false));
registerGame('nid', (area, item, ctx) => mentalLike(area, item, ctx, true));

// ---------- 2. L'Atelier des colonnes : calcul posé ----------
export function buildSteps(q, method) {
  const A = digits(q.a), B = digits(q.b), Rd = digits(q.ans);
  const steps = [];
  if (q.op === '+') {
    const opLen = Math.max(A.length, B.length);
    let c = 0;
    for (let i = 0; i < Rd.length; i++) {
      const s = (A[i] || 0) + (B[i] || 0) + c;
      steps.push({ t: 'res', col: i, exp: s % 10, sum: s, carryIn: c });
      c = s >= 10 ? 1 : 0;
      if (c && i + 1 < opLen) steps.push({ t: 'carry', col: i + 1, exp: 1 });
    }
  } else if (method === 'emprunt') {
    const T = [...A];
    for (let i = 0; i < Rd.length; i++) {
      const need = B[i] || 0;
      if (T[i] < need) {
        let j = i + 1; while (T[j] === 0) j++;
        for (let k = j; k > i; k--) { steps.push({ t: 'borrow', col: k, from: T[k], target: i, top: T[i], need }); T[k] -= 1; T[k - 1] += 10; }
      }
      steps.push({ t: 'res', col: i, exp: T[i] - need, top: T[i], need });
    }
  } else {
    let k = 0;
    for (let i = 0; i < Rd.length; i++) {
      const need = (B[i] || 0) + k, top = A[i];
      const borrow = top < need;
      steps.push({ t: 'res', col: i, exp: (borrow ? top + 10 : top) - need, top, need, bot: B[i] || 0, k, borrow });
      k = borrow ? 1 : 0;
      if (borrow && i + 1 < Rd.length) steps.push({ t: 'bcarry', col: i + 1, exp: 1 });
    }
  }
  return steps;
}

function hintFor(st, q, method, reveal = true) {
  const u = UNIT[st.col], u1 = UNIT1[st.col];
  const A = digits(q.a), B = digits(q.b);
  if (st.t === 'res' && q.op === '+') {
    if (st.col >= Math.max(A.length, B.length)) return `Il reste la retenue : j'écris 1 chez les ${u}.`;
    const parts = [A[st.col] || 0]; if (B[st.col] !== undefined) parts.push(B[st.col]);
    if (!reveal) return `Les ${u} : ${parts.join(' + ')}${st.carryIn ? ' + 1 de retenue' : ''} = ?`;
    let s = `Les ${u} : ${parts.join(' + ')}${st.carryIn ? ' + 1 de retenue' : ''} = ${st.sum}.`;
    s += st.sum >= 10 ? ` J'écris ${st.exp} et je retiens 1.` : ` J'écris ${st.exp}.`;
    return s;
  }
  if (st.t === 'carry') return `Je pose la retenue 1 en haut, chez les ${u}.`;
  if (st.t === 'bcarry') return `J'ai ajouté 10 en haut, alors j'ajoute 1 en bas chez les ${u}.`;
  if (st.t === 'borrow') {
    if (st.col > st.target + 1) return `${st.top} − ${st.need}, c'est impossible, et il n'y a pas de ${UNIT1[st.target + 1]} à casser. Je casse d'abord une ${u1} : touche le ${st.from} des ${u}.`;
    if (st.from >= 10) return `Maintenant, je casse une ${u1} : touche le ${st.from} des ${u}.`;
    return `${st.top} − ${st.need}, c'est impossible. Je casse une ${u1} : touche le ${st.from} des ${u}.`;
  }
  if (st.t === 'res' && method === 'emprunt') return `Les ${u} : ${st.top} − ${st.need} = ${reveal ? st.exp + '.' : '?'}`;
  if (st.t === 'res') {
    const needTxt = st.k ? `${st.bot} + 1 de retenue, donc ${st.need}` : `${st.need}`;
    if (st.borrow) return `Les ${u} : ${st.top} − ${needTxt}, c'est impossible. J'ajoute 10 en haut : ${st.top + 10} − ${st.need} = ${reveal ? st.exp + '. Je retiens 1.' : '?'}`;
    return `Les ${u} : ${st.top} − ${needTxt} = ${reveal ? st.exp + '.' : '?'}`;
  }
  return '';
}

registerGame('pose', (area, item, { done }) => {
  const q = item.data;
  const method = state.settings.subMethod;
  const guide = q.guide || 'semi';
  const A = digits(q.a), B = digits(q.b), Rd = digits(q.ans);
  const opLen = Math.max(A.length, B.length);
  const cols = q.op === '+' ? opLen + 1 : opLen;
  const steps = guide === 'libre' ? [] : buildSteps(q, method);
  let si = 0, errors = 0, attempts = 0, checks = 0;

  // état des cases
  const res = new Array(cols).fill(''), carry = new Array(cols).fill(''), bcarry = new Array(cols).fill('');
  const top = [...A];
  const tens = new Array(cols).fill(false); // petit « 1 » devant le chiffre du haut (compensation)
  const gave = new Array(cols).fill(0), recv = new Array(cols).fill(0); // emprunt : chiffre barré, dizaine reçue
  const status = { res: [], carry: [], bcarry: [] };
  let active = { row: 'res', col: 0 };

  const grid = h('div', { class: 'pose-grid', style: { gridTemplateColumns: `40px repeat(${cols}, var(--cell))` } });
  const msg = h('div', { class: 'msg pose-msg' });
  const showHint = (text, voice) => { msg.innerHTML = ''; if (text) { msg.append(h('div', { class: 'explain' }, '💡 ' + text)); if (voice) speak(text.replace(/−/g, 'moins').replace('= ?', 'égale combien ?')); } };

  function cellBtn(row, col, value, extra = '') {
    const st = status[row][col] || '';
    const isActive = active && active.row === row && active.col === col;
    return h('button', {
      class: `cell ${row} ${st} ${isActive ? 'active' : ''} ${extra}`, type: 'button',
      onclick: () => { if (guide === 'libre') { active = { row, col }; draw(); } },
    }, value);
  }
  function topCell(col) {
    const orig = A[col];
    if (orig === undefined) return h('div', { class: 'cell ghost' });
    let inner;
    if (gave[col]) inner = h('span', { class: 'crossed' }, h('s', {}, String(orig)), h('sup', {}, String(top[col])));
    else if (recv[col] || tens[col]) inner = h('span', {}, h('small', { class: 'ten' }, '1'), String(orig));
    else inner = h('span', {}, String(orig));
    const st = steps[si];
    const want = st && st.t === 'borrow' && st.col === col && guide === 'guide';
    return h('button', { class: 'cell top' + (want ? ' want' : ''), type: 'button', onclick: () => tapTop(col) }, inner);
  }
  function draw() {
    grid.innerHTML = '';
    // en-têtes
    grid.append(h('div'));
    for (let c = cols - 1; c >= 0; c--) grid.append(h('div', { class: 'col-head u' + c }, UNIT_LETTER[c]));
    // retenues (addition)
    grid.append(h('div'));
    for (let c = cols - 1; c >= 0; c--) {
      const show = q.op === '+' && c >= 1 && c < opLen && (guide === 'libre' || carry[c] || (steps[si] && steps[si].t === 'carry' && steps[si].col === c));
      grid.append(show ? cellBtn('carry', c, carry[c], 'small') : h('div', { class: 'cell ghost small' }));
    }
    // nombre du haut
    grid.append(h('div'));
    for (let c = cols - 1; c >= 0; c--) grid.append(topCell(c));
    // nombre du bas
    grid.append(h('div', { class: 'sign' }, q.op));
    for (let c = cols - 1; c >= 0; c--) {
      grid.append(B[c] === undefined ? h('div', { class: 'cell ghost' }) : h('div', { class: 'cell bot' }, String(B[c])));
    }
    // retenues du bas (soustraction par compensation)
    if (q.op === '−' && method === 'compensation') {
      grid.append(h('div'));
      for (let c = cols - 1; c >= 0; c--) {
        const show = c >= 1 && c < Rd.length + (guide === 'libre' ? 1 : 0) && (guide === 'libre' || bcarry[c] || (steps[si] && steps[si].t === 'bcarry' && steps[si].col === c));
        grid.append(show ? cellBtn('bcarry', c, bcarry[c] ? '+' + bcarry[c] : '', 'small') : h('div', { class: 'cell ghost small' }));
      }
    }
    grid.append(h('div', { class: 'line', style: { gridColumn: `1 / span ${cols + 1}` } }));
    // résultat
    grid.append(h('div', { class: 'sign' }, ''));
    for (let c = cols - 1; c >= 0; c--) {
      const usable = guide === 'libre' ? true : steps.some(s => s.t === 'res' && s.col === c);
      grid.append(usable ? cellBtn('res', c, res[c]) : h('div', { class: 'cell ghost' }));
    }
  }

  function currentStepSetup() {
    const st = steps[si];
    attempts = 0;
    if (!st) return;
    active = st.t === 'borrow' ? null : { row: st.t, col: st.col };
    if (method === 'compensation' && q.op === '−' && st.t === 'res' && st.borrow && guide === 'guide') tens[st.col] = true;
    if (guide === 'guide') showHint(hintFor(st, q, method, false), true);
    else if (st.t === 'borrow') showHint('Il faut casser une ' + (UNIT1[st.col] || '') + ' : touche le bon chiffre en haut.', false);
    else showHint('', false);
    draw();
  }

  async function stepOk() {
    const st = steps[si];
    if (method === 'compensation' && q.op === '−' && st.t === 'res' && st.borrow) tens[st.col] = true;
    si++;
    if (si >= steps.length) return complete(errors === 0);
    currentStepSetup();
  }
  function stepWrong(row, col) {
    errors++; attempts++;
    sfx.soft(); buzz(50);
    const st = steps[si];
    showHint(hintFor(st, q, method), guide === 'guide' || attempts >= 1);
    if (attempts >= 2) {
      // on montre la réponse et on continue
      if (st.t === 'borrow') applyBorrow(st.col);
      else { const arr = { res, carry, bcarry }[st.t]; arr[st.col] = String(st.exp); status[st.t][st.col] = 'shown'; }
      setTimeout(() => stepOk(), 900);
    } else if (row) { const arr = { res, carry, bcarry }[row]; arr[col] = ''; }
    draw();
  }
  function applyBorrow(col) { top[col] -= 1; top[col - 1] += 10; gave[col]++; recv[col - 1]++; }

  function tapTop(col) {
    if (guide === 'libre') {
      if (col >= 1 && top[col] > 0 && top[col - 1] < 10 && method === 'emprunt' && q.op === '−') { applyBorrow(col); sfx.tap(); }
      else if (method === 'compensation' && q.op === '−') { tens[col] = !tens[col]; sfx.tap(); }
      draw(); return;
    }
    const st = steps[si];
    if (!st || st.t !== 'borrow') return;
    if (st.col === col) { applyBorrow(col); sfx.good(); stepOk(); }
    else stepWrong();
  }

  function typeDigit(d) {
    if (!active) { if (steps[si] && steps[si].t === 'borrow') { showHint(hintFor(steps[si], q, method), guide === 'guide'); } return; }
    const { row, col } = active;
    const arr = { res, carry, bcarry }[row];
    if (guide === 'libre') {
      arr[col] = d; status[row][col] = '';
      if (row === 'res' && col + 1 < cols) active = { row: 'res', col: col + 1 };
      draw(); return;
    }
    const st = steps[si];
    if (!st) return;
    arr[col] = d;
    if (+d === st.exp) { status[row][col] = 'ok'; sfx.tap(); draw(); stepOk(); }
    else stepWrong(row, col);
  }

  function libreCheck() {
    checks++;
    let wrong = [];
    for (let c = 0; c < cols; c++) {
      const exp = c < Rd.length ? String(Rd[c]) : '';
      const got = res[c] === '0' && exp === '' ? '' : res[c];
      if (got !== exp) wrong.push(c); else status.res[c] = exp ? 'ok' : '';
    }
    if (!wrong.length) return complete(errors === 0);
    errors++;
    sfx.soft(); buzz(60);
    const c = Math.min(...wrong);
    // diagnostic : retenue oubliée ou soustraction à l'envers
    const allSteps = buildSteps(q, method);
    const rs = allSteps.find(s => s.t === 'res' && s.col === c);
    let diag = '';
    const got = +res[c];
    if (rs && q.op === '+' && rs.carryIn && got === (rs.exp + 9) % 10) diag = 'N\'oublie pas la retenue ! ';
    if (rs && q.op === '−' && (rs.k || (method === 'emprunt' && top[c] !== A[c])) && got === rs.exp + 1) diag = 'N\'oublie pas la retenue ! ';
    if (rs && q.op === '−' && A[c] < (B[c] || 0) && got === (B[c] || 0) - A[c]) diag = 'Attention : on enlève toujours le chiffre du bas au chiffre du haut. Ici, il faut une retenue ! ';
    wrong.forEach(w => { status.res[w] = 'bad'; });
    showHint(diag + (rs ? hintFor(rs, q, method) : ''), true);
    draw();
    if (checks >= 3) {
      setTimeout(() => { for (let k = 0; k < cols; k++) { res[k] = k < Rd.length ? String(Rd[k]) : ''; if (wrong.includes(k)) status.res[k] = 'shown'; } draw(); setTimeout(() => complete(false), 1400); }, 1200);
    } else {
      setTimeout(() => { wrong.forEach(w => { res[w] = ''; status.res[w] = 'bad-empty'; }); active = { row: 'res', col: c }; draw(); }, 900);
    }
  }

  async function complete(ok) {
    active = null; draw();
    grid.classList.add('done');
    if (ok) { sfx.good(); buzz(20); msg.innerHTML = ''; msg.append(h('div', { class: 'fb fb-good' }, '🪶 ' + praise())); }
    await speak(`${sayCalc(q)} égale ${q.ans}`);
    await wait(500);
    done({ ok });
  }

  const pad = numpad({
    onDigit: typeDigit,
    onBack: () => { if (guide === 'libre' && active) { ({ res, carry, bcarry })[active.row][active.col] = ''; draw(); } },
    onEnter: () => { if (guide === 'libre') libreCheck(); },
    enter: guide === 'libre',
  });
  const head = h('div', { class: 'pose-head' },
    h('span', {}, guide === 'libre' ? 'Pose et calcule, puis ✔' : 'Calcule colonne par colonne, en commençant par la droite ←'),
    h('button', { class: 'icon-btn speak', onclick: () => speak(sayCalc(q)) }, '🔊'));
  area.append(h('div', { class: 'calc-game pose' }, head, grid, msg, pad));
  if (guide === 'libre') { active = { row: 'res', col: 0 }; draw(); }
  else currentStepSetup();
});
