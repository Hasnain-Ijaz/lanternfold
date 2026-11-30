/*
 * Builds the paper lantern from a diamond fold: rows of points are offset by
 * half a step and joined into triangles. Each triangle is shaded by its
 * distance from the light inside.
 */
const CENTER_X = 200
const TOP = 60
const HEIGHT = 400
const ROWS = 8
const COLUMNS = 5
const LIGHT = { x: CENTER_X, y: 285 }

const shades = [
  { at: 0, rgb: [255, 240, 220] },
  { at: 0.32, rgb: [255, 176, 112] },
  { at: 0.62, rgb: [205, 124, 168] },
  { at: 0.85, rgb: [109, 74, 224] },
  { at: 1, rgb: [72, 44, 150] },
]

function shadeAt(value) {
  const t = Math.min(1, Math.max(0, value))
  const next = Math.max(
    1,
    shades.findIndex((shade) => shade.at >= t),
  )
  const from = shades[next - 1]
  const to = shades[next]
  const mix = (t - from.at) / (to.at - from.at)
  const channels = from.rgb.map((channel, index) =>
    Math.round(channel + (to.rgb[index] - channel) * mix),
  )
  return `rgb(${channels.join(' ')})`
}

function createRow(row) {
  const progress = row / ROWS
  // Math.max guards against a tiny negative sine at the last row.
  const curve = Math.max(0, Math.sin(Math.PI * progress)) ** 0.8
  const halfWidth = 62 + 108 * curve
  const y = TOP + HEIGHT * progress
  const step = Math.PI / COLUMNS
  const angles = Array.from(
    { length: COLUMNS + 1 },
    (_, column) => -Math.PI / 2 + column * step,
  )

  if (row % 2 === 1) {
    const middles = angles.slice(0, -1).map((angle) => angle + step / 2)
    angles.splice(1, angles.length - 2, ...middles)
  }

  return angles.map((angle) => ({
    x: CENTER_X + halfWidth * Math.sin(angle),
    y,
  }))
}

function createFacet(points, shift) {
  const x = points.reduce((sum, point) => sum + point.x, 0) / 3
  const y = points.reduce((sum, point) => sum + point.y, 0) / 3
  const distance = Math.hypot((x - LIGHT.x) / 185, (y - LIGHT.y) / 250)

  return {
    points: points
      .map((point) => `${point.x.toFixed(1)},${point.y.toFixed(1)}`)
      .join(' '),
    fill: shadeAt(distance + shift),
  }
}

function createFacets() {
  const rows = Array.from({ length: ROWS + 1 }, (_, row) => createRow(row))

  return rows.slice(0, -1).flatMap((current, index) => {
    const below = rows[index + 1]
    const [even, odd] = index % 2 === 0 ? [current, below] : [below, current]
    const evenShift = index % 2 === 0 ? -0.06 : 0.1
    const facets = []

    for (let i = 0; i < COLUMNS; i += 1) {
      facets.push(createFacet([even[i], even[i + 1], odd[i + 1]], evenShift))
    }
    for (let i = 0; i <= COLUMNS; i += 1) {
      facets.push(createFacet([odd[i], odd[i + 1], even[i]], 0.04 - evenShift))
    }
    return facets
  })
}

export const lanternFacets = createFacets()
