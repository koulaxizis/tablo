// Line drawings for «Κινούμαι και μετά ησυχάζω». Shared by the game and the printable cards.
// Each pose is a stick figure (head + polylines) on a 200x200 grid, plus optional extras.
// Shapes differ clearly from one another, so no card depends on colour alone.
(function () {
  const INK = '#2b2a26';
  const line = (pts) => `<polyline points="${pts.join(' ')}" fill="none" stroke="${INK}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
  const fig = (head, parts, extra = '', before = '') =>
    `${before}<circle cx="${head[0]}" cy="${head[1]}" r="15" fill="#fffdf7" stroke="${INK}" stroke-width="8"/>${parts.map(line).join('')}${extra}`;
  const soft = (d, w = 5) => `<path d="${d}" fill="none" stroke="#8a857a" stroke-width="${w}" stroke-linecap="round"/>`;
  const ground = soft('M40 190 L160 190', 4);

  const POSES = {
    // Stand tall, arms up
    tall: fig([100, 42], [[100, 58, 100, 122], [100, 72, 74, 22], [100, 72, 126, 22], [100, 122, 86, 186], [100, 122, 114, 186]],
      soft('M30 60 L30 20 M20 32 L30 20 L40 32') + ground),
    // Curl up small, close to the floor
    low: fig([96, 112], [[104, 126, 118, 160], [108, 134, 84, 160], [118, 160, 92, 172, 84, 188], [118, 160, 130, 188]],
      soft('M30 130 L30 170 M20 158 L30 170 L40 158') + ground),
    // Run on the spot, knee up
    fast: fig([108, 40], [[106, 56, 98, 116], [104, 72, 132, 92, 146, 72], [104, 72, 80, 94, 66, 80], [98, 116, 130, 124, 126, 156], [98, 116, 88, 152, 74, 186]],
      soft('M28 70 L52 70 M20 96 L50 96 M30 122 L56 122') + ground),
    // Move slowly, like a snail
    slow: fig([96, 44], [[96, 60, 98, 122], [97, 76, 78, 108], [97, 76, 118, 106], [98, 122, 86, 186], [98, 122, 112, 186]],
      `<circle cx="150" cy="170" r="14" fill="none" stroke="#8a857a" stroke-width="5"/>${soft('M150 170 m-6 0 a6 6 0 1 1 6 6')}${soft('M136 184 L176 184 L182 168')}` + ground),
    // Heavy steps, wide and strong, like an elephant
    heavy: fig([100, 52], [[100, 68, 100, 120], [100, 82, 68, 96, 62, 124], [100, 82, 132, 96, 138, 124], [100, 120, 72, 146, 62, 186], [100, 120, 128, 146, 138, 186]],
      soft('M44 178 L34 168 M44 190 L28 190 M156 178 L166 168 M156 190 L172 190') + ground),
    // Light steps on tiptoe, arms out softly
    light: fig([100, 40], [[100, 56, 100, 118], [100, 74, 66, 82, 46, 76], [100, 74, 134, 82, 154, 76], [100, 118, 92, 160, 96, 186], [100, 118, 110, 160, 106, 186]],
      `<circle cx="40" cy="120" r="4" fill="#8a857a"/><circle cx="160" cy="112" r="4" fill="#8a857a"/><circle cx="52" cy="150" r="3" fill="#8a857a"/><circle cx="150" cy="146" r="3" fill="#8a857a"/>` + ground),
    // Statue on a stand: freeze
    statue: fig([100, 34], [[100, 50, 100, 108], [100, 64, 84, 104], [100, 64, 116, 104], [100, 108, 90, 158], [100, 108, 110, 158]],
      `<rect x="62" y="162" width="76" height="28" rx="4" fill="#dfe8ef" stroke="${INK}" stroke-width="7"/>` +
      soft('M34 40 L34 70 M21 47 L47 63 M21 63 L47 47', 4) + soft('M166 40 L166 70 M153 47 L179 63 M153 63 L179 47', 4)),
    // Lie down and rest
    rest: fig([44, 150], [[60, 156, 126, 160], [78, 158, 98, 146], [126, 160, 166, 156], [126, 160, 164, 172]],
      soft('M24 182 L180 182', 4) + soft('M128 108 q8 -10 16 0 M150 92 q6 -8 12 0', 4)),
    // Walk at an easy pace (middle of the body meter)
    walk: fig([100, 42], [[100, 58, 100, 120], [100, 74, 84, 110], [100, 74, 118, 108], [100, 120, 84, 186], [100, 120, 118, 184]], ground),
  };

  window.TabloPoses = {
    svg(name, label) {
      const aria = label ? `role="img" aria-label="${label}"` : 'aria-hidden="true"';
      return `<svg viewBox="0 0 200 200" ${aria}>${POSES[name] || ''}</svg>`;
    },
    names: Object.keys(POSES),
  };
})();
