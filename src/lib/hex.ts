import { HexCoord } from "@/types/curriculum";

const SQRT3 = Math.sqrt(3);

/**
 * Converts axial hex coordinates (q, r) to 2D pixel coordinates (pointy-top orientation).
 */
export function axialToPixel(coord: HexCoord, size: number): { x: number; y: number } {
  const x = size * (SQRT3 * coord.q + (SQRT3 / 2) * coord.r);
  const y = size * ((3 / 2) * coord.r);
  return { x, y };
}

/**
 * Returns the 6 corner points of a pointy-top hexagon centered at (cx, cy).
 */
export function getHexCorners(
  cx: number,
  cy: number,
  radius: number
): Array<{ x: number; y: number }> {
  const corners: Array<{ x: number; y: number }> = [];
  for (let i = 0; i < 6; i++) {
    const angleRad = ((60 * i - 30) * Math.PI) / 180;
    corners.push({
      x: cx + radius * Math.cos(angleRad),
      y: cy + radius * Math.sin(angleRad),
    });
  }
  return corners;
}

export function hexPolygonPoints(cx: number, cy: number, radius: number): string {
  return getHexCorners(cx, cy, radius)
    .map((p) => `${p.x.toFixed(2)},${p.y.toFixed(2)}`)
    .join(" ");
}

/**
 * Axial neighbor directions for pointy-top hexes, aligned with edge indices (corner i -> corner (i+1)%6).
 * Corner angles: -30, 30, 90, 150, 210, 270 deg.
 * Edge mid-angles: 0 (E), 60 (SE), 120 (SW), 180 (W), 240 (NW), 300 (NE).
 */
const HEX_NEIGHBOR_DIRS: HexCoord[] = [
  { q: 1, r: 0 },   // Edge 0: East (0 deg)
  { q: 0, r: 1 },   // Edge 1: South-East (60 deg)
  { q: -1, r: 1 },  // Edge 2: South-West (120 deg)
  { q: -1, r: 0 },  // Edge 3: West (180 deg)
  { q: 0, r: -1 },  // Edge 4: North-West (240 deg)
  { q: 1, r: -1 },  // Edge 5: North-East (300 deg)
];

/**
 * Computes the outer perimeter segments for a cluster of hex tiles so we can render
 * a glowing unified island silhouette border around the cluster.
 */
export function getClusterOuterEdges(
  tiles: HexCoord[],
  size: number
): Array<{ x1: number; y1: number; x2: number; y2: number }> {
  const tileSet = new Set(tiles.map((t) => `${t.q},${t.r}`));
  const edges: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];

  for (const tile of tiles) {
    const center = axialToPixel(tile, size);
    const corners = getHexCorners(center.x, center.y, size);

    for (let i = 0; i < 6; i++) {
      const dir = HEX_NEIGHBOR_DIRS[i];
      const neighborKey = `${tile.q + dir.q},${tile.r + dir.r}`;
      if (!tileSet.has(neighborKey)) {
        const c1 = corners[i];
        const c2 = corners[(i + 1) % 6];
        edges.push({ x1: c1.x, y1: c1.y, x2: c2.x, y2: c2.y });
      }
    }
  }

  return edges;
}
