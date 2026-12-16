// Ολογραφική επιφάνεια: το κουτί γέρνει προς το ποντίκι και η αντανάκλαση το ακολουθεί.
// Σε οθόνη αφής η λάμψη περνά μία φορά, όταν το κουτί εμφανιστεί.
const moving = () => !document.documentElement.classList.contains('still');
const boxes = document.querySelectorAll<HTMLElement>('.holo');

const seen = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (!e.isIntersecting) continue;
    seen.unobserve(e.target);
    if (moving()) e.target.classList.add('glint');
  }
}, { threshold: 0.35 });

boxes.forEach((box) => {
  seen.observe(box);
  box.addEventListener('animationend', (event) => {
    if (event.animationName === 'glint') box.classList.remove('glint');
  });
  box.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !moving()) return;
    const r = box.getBoundingClientRect();
    const x = (event.clientX - r.left) / r.width;
    const y = (event.clientY - r.top) / r.height;
    const tilt = Math.min(7, 2200 / r.width);
    box.style.setProperty('--x', `${x * 100}%`);
    box.style.setProperty('--y', `${y * 100}%`);
    box.style.setProperty('--ry', `${(x - 0.5) * tilt}deg`);
    box.style.setProperty('--rx', `${(0.5 - y) * tilt}deg`);
    box.classList.add('lit');
  });
  box.addEventListener('pointerleave', () => {
    box.classList.remove('lit');
    box.style.setProperty('--rx', '0deg');
    box.style.setProperty('--ry', '0deg');
  });
});

export {};
