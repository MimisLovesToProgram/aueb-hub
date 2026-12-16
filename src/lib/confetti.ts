// Κομφετί από χαρακτήρες του terminal: πετάγεται από τις δύο άκρες και πέφτει. Το canvas φεύγει μόλις τελειώσει.
const COLORS = ['#006b2d', '#1f9d4d', '#3dff7f', '#0a0a0a', '#7ccf96'];
const GLYPHS = ['{', '}', '$', '#', '/', '*', '+', '0', '1', ';', '■', '■', '■'];

export function confetti() {
  if (document.documentElement.classList.contains('still') || document.querySelector('.confetti')) return;
  const canvas = document.createElement('canvas');
  const scale = Math.min(devicePixelRatio, 2);
  const [width, height] = [innerWidth, innerHeight];
  canvas.className = 'confetti';
  canvas.width = width * scale;
  canvas.height = height * scale;
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:9;pointer-events:none';
  document.body.append(canvas);
  const ctx = canvas.getContext('2d')!;
  ctx.scale(scale, scale);
  ctx.font = "700 18px 'JetBrains Mono Variable', monospace";
  ctx.textAlign = 'center';
  const pick = <T,>(list: T[]) => list[Math.floor(Math.random() * list.length)];
  let pieces = Array.from({ length: Math.min(220, width / 4) }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    return {
      x: side > 0 ? -10 : width + 10, y: height * (0.45 + Math.random() * 0.4),
      vx: side * (3 + Math.random() * width * 0.011), vy: -(5 + Math.random() * 13),
      turn: Math.random() * 6, spin: (Math.random() - 0.5) * 0.3, glyph: pick(GLYPHS), color: pick(COLORS),
    };
  });
  let last = performance.now();
  requestAnimationFrame(function frame(now) {
    const step = Math.min(3, Math.max(0, (now - last) / 16.7));
    last = now;
    ctx.clearRect(0, 0, width, height);
    for (const p of pieces) {
      p.vx *= 0.985 ** step;
      p.vy = p.vy * 0.985 ** step + 0.25 * step;
      p.x += p.vx * step;
      p.y += p.vy * step;
      p.turn += p.spin * step;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.turn);
      ctx.fillStyle = p.color;
      ctx.fillText(p.glyph, 0, 6);
      ctx.restore();
    }
    pieces = pieces.filter((p) => p.y < height + 30);
    if (pieces.length && !document.documentElement.classList.contains('still')) requestAnimationFrame(frame);
    else canvas.remove();
  });
}
