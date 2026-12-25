// What a matched pair does when it clashes (sparks, snow or fireworks), and the falling snow or rain behind the board.
// Everything here ends by itself. Weather is CSS animation only, so no script runs while it falls.
const pick = list => list[Math.floor(Math.random() * list.length)];
const between = (a, b) => a + Math.random() * (b - a);
function fly(fx, className, x, y, css, frames, timing) {
  const p = document.createElement('i');
  p.className = className; p.style.cssText = `left:${x}px;top:${y}px;${css}`; fx.append(p);
  p.animate(frames, { fill: 'both', ...timing }).finished.then(() => p.remove(), () => p.remove());
}
export function sparks(fx, x, y, size) {
  const colours = ['#ffc21a', '#fff3b0', '#ff7a1a', '#ff4f6d'];
  for (let i = 0; i < 12; i++) {
    const angle = (i + Math.random() * .7) / 12 * Math.PI * 2, far = size * between(1.2, 2), dx = Math.cos(angle) * far, dy = Math.sin(angle) * far;
    fly(fx, 'spark', x, y, `background:${colours[i % 4]}`, [
      { transform: `rotate(${angle}rad) scale(.6)`, opacity: 1 },
      { transform: `translate(${dx * .8}px,${dy * .8}px) rotate(${angle}rad) scale(1.2)`, opacity: 1, offset: .55 },
      { transform: `translate(${dx}px,${dy + size * .3}px) rotate(${angle}rad) scale(.3)`, opacity: 0 }],
    { duration: between(420, 620), easing: 'cubic-bezier(.1,.7,.4,1)' });
  }
}
/** A snowball burst: a puff of powder, lumps thrown outwards, then flakes that trickle down the board. */
export function snowBurst(fx, x, y, size) {
  const height = fx.clientHeight, bits = fx.childElementCount > 60 ? 22 : 56; // pairs in quick succession throw less, so the tiles stay readable
  fly(fx, 'snow-puff', x, y, `width:${size * 4.2}px;height:${size * 4.2}px;margin:${-size * 2.1}px`,
    [{ transform: 'scale(.25)', opacity: 1 }, { transform: 'scale(1)', opacity: .75, offset: .45 }, { transform: 'scale(1.3) translateY(8px)', opacity: 0 }], { duration: 650, easing: 'ease-out' });
  for (let i = 0; i < bits; i++) {
    const angle = (i + Math.random()) / bits * Math.PI * 2, far = size * between(.6, 3), dx = Math.cos(angle) * far * 1.25, dy = Math.sin(angle) * far * .8;
    const lump = i % 3 === 0, d = lump ? between(10, 19) : between(4, 8.5), drop = Math.min(height * .85, between(120, 420)), sway = between(-26, 26), total = between(1900, 3300), out = 330 / total;
    fly(fx, 'snow-bit', x, y, `width:${d}px;height:${d}px;margin:${-d / 2}px`, [
      { transform: 'scale(.4)', opacity: 1, easing: 'cubic-bezier(.05,.8,.3,1)' },
      { transform: `translate(${dx}px,${dy}px) scale(1)`, opacity: 1, offset: out, easing: 'ease-in' },
      { transform: `translate(${dx + sway}px,${dy + drop * .45}px) scale(.85)`, opacity: .95, offset: out + (1 - out) * .5, easing: 'linear' },
      { transform: `translate(${dx - sway * .4}px,${dy + drop}px) scale(.55)`, opacity: 0 }], { duration: total });
  }
}
// Fireworks share one canvas. It exists only while sparks are in the air; the loop stops and the canvas goes with the last.
let canvas, ctx, live = [], last = 0;
const FIREWORKS = { 'bonfire-night': ['#ffd27a', '#ff9550', '#ff5b3d', '#fff0c2'], hogmanay: ['#ffd06b', '#ff86c8', '#7de8c4', '#8dbcff'] };
function bloom(x, y, colour, reach, count) {
  const second = Math.random() < .5 ? '#fff6dd' : colour;
  for (let i = 0; i < count; i++) {
    const inner = i % 4 === 0, angle = Math.random() * .12 + i / count * Math.PI * 2, speed = reach * DRAG * (inner ? between(.25, .6) : between(.86, 1.08));
    live.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: between(.9, 1.6), colour: inner ? second : colour, width: between(1.8, 2.8), trail: [] });
  }
  live.push({ x, y, flash: reach * .7, colour, age: 0, life: .28 });
}
const DRAG = 2.6; // a spark thrown at reach * DRAG a second comes to rest about `reach` away
function frame(now) {
  const dt = Math.min(.04, (now - last) / 1000 || .016); last = now;
  ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight);
  const burst = [];
  for (const p of live) {
    p.age += dt;
    const left = 1 - p.age / p.life;
    if (left <= 0) { if (p.bursts) burst.push(p); continue; }
    if (p.flash) {
      const r = p.flash * (1.4 - left * .6), g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r);
      g.addColorStop(0, '#fffaf0'); g.addColorStop(.25, p.colour); g.addColorStop(1, p.colour + '00');
      ctx.globalAlpha = left * .85; ctx.fillStyle = g; ctx.fillRect(p.x - r, p.y - r, r * 2, r * 2); continue;
    }
    p.trail.push(p.x, p.y); if (p.trail.length > (p.bursts ? 16 : 14)) p.trail.splice(0, 2);
    const drag = p.bursts ? 1 : Math.exp(-DRAG * dt);
    p.vx *= drag; p.vy = p.vy * drag + (p.bursts ? 60 : 70) * dt; p.x += p.vx * dt; p.y += p.vy * dt;
    const light = p.bursts ? 1 : Math.min(1, left * 2.2) * (left < .35 && Math.random() < .35 ? .35 : 1), t = p.trail, n = t.length / 2;
    ctx.strokeStyle = p.colour;
    for (let i = 0; i < n; i++) { // the tail thins and fades towards its end
      const k = (i + 1) / n, last = i === n - 1;
      ctx.globalAlpha = light * k * k * .8; ctx.lineWidth = p.width * (.35 + k * .65);
      ctx.beginPath(); ctx.moveTo(t[i * 2], t[i * 2 + 1]); ctx.lineTo(last ? p.x : t[i * 2 + 2], last ? p.y : t[i * 2 + 3]); ctx.stroke();
    }
    ctx.globalAlpha = light * .2; ctx.fillStyle = p.colour; ctx.beginPath(); ctx.arc(p.x, p.y, p.width * 2.1, 0, 7); ctx.fill();
    ctx.globalAlpha = light; ctx.fillStyle = '#fffdf5'; ctx.beginPath(); ctx.arc(p.x, p.y, p.width * .75, 0, 7); ctx.fill();
  }
  live = live.filter(p => p.age < p.life);
  for (const p of burst) bloom(p.x, p.y, p.colour, p.bursts, 40);
  if (live.length) requestAnimationFrame(frame); else { canvas.remove(); canvas = ctx = null; }
}
/** The clash itself bursts, and throws rockets out to both sides that burst in turn. */
export function fireworks(fx, x, y, night) {
  const colours = FIREWORKS[night] ?? FIREWORKS.hogmanay, w = fx.clientWidth, h = fx.clientHeight, reach = Math.max(64, Math.min(150, Math.min(w, h) * .2)), idle = !canvas;
  if (idle) {
    canvas = document.createElement('canvas'); const ratio = Math.min(2, devicePixelRatio || 1);
    canvas.width = w * ratio; canvas.height = h * ratio; fx.append(canvas); ctx = canvas.getContext('2d'); ctx.scale(ratio, ratio); ctx.lineCap = 'round'; live = [];
  }
  bloom(x, y, pick(colours), reach * 1.1, 52);
  [-.36, -.19, .2, .37].forEach((side, i) => {
    const life = between(.32, .7), toX = side * w * between(.8, 1.05), toY = h * between(-.13, .2);
    live.push({ x, y, vx: toX / life, vy: toY / life - 30 * life, age: 0, life, colour: colours[i % colours.length], width: 2.6, bursts: reach * between(.7, 1.05), trail: [] });
  });
  if (idle) { last = performance.now(); requestAnimationFrame(frame); }
}
/** Falling snow or rain: one small element each, more of them on bigger screens. */
export function weatherMarkup(kind, width, height) {
  let html = '';
  if (kind === 'snow') for (let i = Math.min(80, Math.round(width * height / 6000)); i > 0; i--) {
    const d = between(2, 6.5), fall = between(13, 30) * (1.25 - d / 13);
    html += `<b class="flake" style="left:${between(-2, 101).toFixed(1)}%;width:${d.toFixed(1)}px;height:${d.toFixed(1)}px;opacity:${between(.45, .95).toFixed(2)};--fall:${fall.toFixed(1)}s;--from:-${(Math.random() * fall).toFixed(1)}s;--sway:${between(4, 8).toFixed(1)}s"></b>`;
  }
  if (kind === 'rain') for (let i = Math.min(60, Math.round(width * height / 8000)); i > 0; i--) {
    const fall = between(.9, 1.5);
    html += `<b class="drop" style="left:${between(-15, 100).toFixed(1)}%;height:${between(12, 24).toFixed(0)}px;opacity:${between(.2, .5).toFixed(2)};--fall:${fall.toFixed(2)}s;--from:-${(Math.random() * fall).toFixed(2)}s"></b>`;
  }
  return html;
}
