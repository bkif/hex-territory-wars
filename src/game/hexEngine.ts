export interface HexCell {
  q: number;
  r: number;
  owner: 0 | 1 | 2; // 0=neutral, 1=player, 2=AI
  units: number;
}

export function createHexGrid(radius = 3): HexCell[] {
  const cells: HexCell[] = [];
  for (let q = -radius; q <= radius; q++) {
    for (let r = Math.max(-radius, -q - radius); r <= Math.min(radius, -q + radius); r++) {
      let owner: 0 | 1 | 2 = 0;
      let units = 1;
      if (q === -radius && r === 0) { owner = 1; units = 5; }
      if (q === radius && r === 0) { owner = 2; units = 5; }
      cells.push({ q, r, owner, units });
    }
  }
  return cells;
}

export function axialToPixel(q: number, r: number, size: number, cx: number, cy: number): [number, number] {
  const x = size * (Math.sqrt(3) * q + (Math.sqrt(3) / 2) * r) + cx;
  const y = size * ((3 / 2) * r) + cy;
  return [x, y];
}
