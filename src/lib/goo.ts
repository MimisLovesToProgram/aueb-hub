// Μια σταγόνα από pixels ακολουθεί το ποντίκι, τεντώνεται όταν τρέχει και σκάει στο κλικ.
// Ένα pixel του canvas είναι ένα τετράγωνο CELL στην οθόνη. Με multiply βάφει το χαρτί και αφήνει το κείμενο καθαρό.
const CELL = 6;
const TAIL = 9;
const FILL = [61, 255, 127];
const RING = [184, 255, 208];
const root = document.documentElement;

interface Drop { x: number; y: number; vx: number; vy: number; r: number }

if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const canvas = document.createElement('canvas');
  canvas.className = 'goo';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;
  const tail = Array.from({ length: TAIL }, (_, i) => ({ x: 0, y: 0, vx: 0, vy: 0, r: 5.5 - i * 0.45 }));
  let drops: Drop[] = [];
  let pointer: { x: number; y: number } | null = null;
  let running = false;

  const resize = () => {
    canvas.width = Math.ceil(innerWidth / CELL);
    canvas.height = Math.ceil(innerHeight / CELL);
  };
  resize();
  addEventListener('resize', resize);

  function paint(blobs: { x: number; y: number; r: number }[]) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!blobs.length) return;
    // Υπολογίζουμε μόνο το ορθογώνιο γύρω από τη σταγόνα.
    const left = Math.max(0, Math.floor(Math.min(...blobs.map((b) => b.x)) - 14));
    const top = Math.max(0, Math.floor(Math.min(...blobs.map((b) => b.y)) - 14));
    const right = Math.min(canvas.width, Math.ceil(Math.max(...blobs.map((b) => b.x)) + 14));
    const bottom = Math.min(canvas.height, Math.ceil(Math.max(...blobs.map((b) => b.y)) + 14));
    if (right <= left || bottom <= top) return;
    const image = ctx.createImageData(right - left, bottom - top);
    for (let y = top, at = 0; y < bottom; y++) {
      for (let x = left; x < right; x++, at += 4) {
        let field = 0;
        for (const b of blobs) field += (b.r * b.r) ** 2 / ((x - b.x) ** 2 + (y - b.y) ** 2 + 0.01) ** 2;
        if (field < 0.45) continue;
        const color = field > 1 ? FILL : RING;
        image.data.set([color[0], color[1], color[2], 255], at);
      }
    }
    ctx.putImageData(image, left, top);
  }

  function frame() {
    if (!pointer || root.classList.contains('still')) {
      running = false;
      drops = [];
      paint([]);
      return;
    }
    let energy = drops.length;
    tail.forEach((p, i) => {
      const goal = i ? tail[i - 1] : pointer!;
      if (i) {
        p.vx = (p.vx + (goal.x - p.x) * 0.3) * 0.55;
        p.vy = (p.vy + (goal.y - p.y) * 0.3) * 0.55;
        p.x += p.vx;
        p.y += p.vy;
        energy += Math.abs(p.vx) + Math.abs(p.vy);
      } else Object.assign(p, goal);
    });
    for (const d of drops) {
      d.x += d.vx;
      d.y += d.vy;
      d.vy += 0.07;
      d.r -= 0.05;
    }
    drops = drops.filter((d) => d.r > 0.6);
    paint([...tail, ...drops]);
    // Όταν ηρεμήσει, σταματάμε να ζωγραφίζουμε μέχρι την επόμενη κίνηση.
    running = energy > 0.02;
    if (running) requestAnimationFrame(frame);
  }
  const wake = () => {
    if (running) return;
    running = true;
    requestAnimationFrame(frame);
  };
  addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse') return;
    const at = { x: event.clientX / CELL, y: event.clientY / CELL };
    if (!pointer) tail.forEach((p) => Object.assign(p, at, { vx: 0, vy: 0 }));
    else if (drops.length < 14 && Math.hypot(at.x - pointer.x, at.y - pointer.y) > 7) {
      drops.push({ ...at, vx: (at.x - pointer.x) * 0.12, vy: (at.y - pointer.y) * 0.12, r: 2.4 });
    }
    pointer = at;
    wake();
  });
  addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || !pointer) return;
    for (let i = 0; i < 9; i++) {
      const angle = (i / 9) * Math.PI * 2;
      drops.push({ ...pointer, vx: Math.cos(angle) * 1.3, vy: Math.sin(angle) * 1.3 - 0.4, r: 2.8 });
    }
    wake();
  });
  root.addEventListener('pointerleave', () => {
    pointer = null;
    wake();
  });
}

export {};
