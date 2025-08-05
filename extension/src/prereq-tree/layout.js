export const NODE_W = 110;
export const NODE_H = 40;
const GAP_X = 28;
const LEVEL_GAP_Y = 70;
const PAD_X = 32;
const PAD_TOP = 24;

// Centres each level on its own row. Returns node positions plus the overall SVG size.
export function layoutLevels(levels) {
  const rowWidth = (level) => level.length * NODE_W + (level.length - 1) * GAP_X;
  const width = Math.max(...levels.map(rowWidth)) + PAD_X * 2;
  const height = PAD_TOP + levels.length * LEVEL_GAP_Y - (LEVEL_GAP_Y - NODE_H) + 16;

  const positions = new Map();
  levels.forEach((level, levelIndex) => {
    const startX = (width - rowWidth(level)) / 2;
    const y = PAD_TOP + levelIndex * LEVEL_GAP_Y;
    level.forEach((code, i) => {
      const x = startX + i * (NODE_W + GAP_X);
      positions.set(code, { x, y, cx: x + NODE_W / 2, cy: y + NODE_H / 2 });
    });
  });

  return { positions, width, height };
}
