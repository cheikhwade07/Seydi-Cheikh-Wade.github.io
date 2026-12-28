// Interactive star field: dots drift, link up when close, move away from the
// pointer, and a click adds a few more. mount(canvas) returns a stop function.
const LINK = 150;
const REACH = 120;
const SHADES = 5; // lines are drawn in a few batches instead of one by one

export function mount(canvas) {
  const ctx = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const pointer = { x: -9999, y: -9999, moved: 0 };
  let w = 0, h = 0, base = 0, dots = [], raf = 0, last = 0;

  const dot = (x = Math.random() * w, y = Math.random() * h) => {
    const angle = Math.random() * 6.28, speed = 8 + Math.random() * 14;
    // px/py is how far the pointer has pushed the dot off its own path
    return { x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, r: 1.1 + Math.random() * 1.5, px: 0, py: 0 };
  };

  const resize = () => {
    const nw = innerWidth, nh = innerHeight;
    if (nw === w && Math.abs(nh - h) < 120) return; // phone address bar
    const dpr = Math.min(devicePixelRatio || 1, 1.5);
    const sx = w ? nw / w : 1, sy = h ? nh / h : 1;
    w = nw; h = nh;
    canvas.width = w * dpr; canvas.height = h * dpr;
    canvas.style.width = `${w}px`; canvas.style.height = `${h}px`;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    base = Math.max(24, Math.min(70, Math.round((w * h) / 14500)));
    dots.forEach((d) => { d.x *= sx; d.y *= sy; });
    dots.length = Math.min(dots.length, base);
    while (dots.length < base) dots.push(dot());
  };

  const draw = (dt) => {
    ctx.clearRect(0, 0, w, h);
    const ease = 1 - Math.exp(-dt * 9);
    for (const d of dots) {
      d.x += d.vx * dt; d.y += d.vy * dt;
      if (d.x < -20) d.x = w + 20; else if (d.x > w + 20) d.x = -20;
      if (d.y < -20) d.y = h + 20; else if (d.y > h + 20) d.y = -20;
      const dx = d.x - pointer.x, dy = d.y - pointer.y, far = Math.hypot(dx, dy) || 1;
      const push = far < REACH ? REACH - far : 0;
      d.px += ((dx / far) * push - d.px) * ease;
      d.py += ((dy / far) * push - d.py) * ease;
      d.sx = d.x + d.px; d.sy = d.y + d.py;
    }
    const batches = Array.from({ length: SHADES }, () => new Path2D());
    for (let i = 0; i < dots.length; i++) {
      for (let j = i + 1; j < dots.length; j++) {
        const dx = dots[i].sx - dots[j].sx;
        if (dx > LINK || dx < -LINK) continue;
        const dy = dots[i].sy - dots[j].sy, d2 = dx * dx + dy * dy;
        if (d2 >= LINK * LINK) continue;
        const path = batches[Math.floor((1 - Math.sqrt(d2) / LINK) * SHADES)] || batches[SHADES - 1];
        path.moveTo(dots[i].sx, dots[i].sy); path.lineTo(dots[j].sx, dots[j].sy);
      }
    }
    ctx.lineWidth = 1;
    batches.forEach((path, i) => { ctx.strokeStyle = `rgba(190,225,245,${(((i + .5) / SHADES) * .34).toFixed(3)})`; ctx.stroke(path); });
    ctx.fillStyle = 'rgba(234,246,255,.62)';
    ctx.beginPath();
    for (const d of dots) { ctx.moveTo(d.sx + d.r, d.sy); ctx.arc(d.sx, d.sy, d.r, 0, 6.28); }
    ctx.fill();
  };

  const loop = (now) => {
    raf = requestAnimationFrame(loop);
    // Full speed while the pointer is moving, 30 fps for the slow drift.
    if (now - pointer.moved > 700 && now - last < 31) return;
    draw(Math.min((now - last) / 1000, .1));
    last = now;
  };
  const update = () => {
    cancelAnimationFrame(raf);
    if (still.matches) draw(0);
    else if (!document.hidden) { last = performance.now(); raf = requestAnimationFrame(loop); }
  };

  const onMove = (e) => { pointer.x = e.clientX; pointer.y = e.clientY; pointer.moved = performance.now(); };
  const onLeave = () => { pointer.x = pointer.y = -9999; pointer.moved = performance.now(); };
  const onUp = (e) => { if (e.pointerType !== 'mouse') onLeave(); };
  const onClick = (e) => {
    if (still.matches || e.target.closest?.('a, button, input, select, textarea, summary, label')) return;
    for (let i = 0; i < 4; i++) dots.push(dot(e.clientX + (Math.random() - .5) * 60, e.clientY + (Math.random() - .5) * 60));
    if (dots.length > base + 24) dots.splice(base, dots.length - base - 24); // oldest added dots go first
  };
  const onResize = () => { resize(); if (still.matches) draw(0); };

  resize(); update();
  addEventListener('resize', onResize);
  addEventListener('pointermove', onMove, { passive: true });
  addEventListener('pointerup', onUp, { passive: true });
  addEventListener('pointercancel', onLeave, { passive: true });
  addEventListener('click', onClick);
  document.documentElement.addEventListener('pointerleave', onLeave);
  document.addEventListener('visibilitychange', update);
  still.addEventListener('change', update);

  return () => {
    cancelAnimationFrame(raf);
    removeEventListener('resize', onResize);
    removeEventListener('pointermove', onMove);
    removeEventListener('pointerup', onUp);
    removeEventListener('pointercancel', onLeave);
    removeEventListener('click', onClick);
    document.documentElement.removeEventListener('pointerleave', onLeave);
    document.removeEventListener('visibilitychange', update);
    still.removeEventListener('change', update);
  };
}
