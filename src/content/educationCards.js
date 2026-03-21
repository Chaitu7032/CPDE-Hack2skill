// UI/UX copy: friendly, non-robot, “helpful expert”.
export const educationCards = [
  {
    title: 'Micro‑variability is invisible—until it isn’t.',
    body: 'Even in one field, one corner can be thirsty while another stays waterlogged. CPDE watches those hidden differences early, before leaves change color.',
    action: 'Walk to the “most different” corner first today.',
  },
  {
    title: 'Nutrient lock‑in can happen after heavy rain.',
    body: 'Sometimes fertilizer is in the soil, but the plant can’t absorb it because pH or moisture is off. The crop looks fine… until growth suddenly slows.',
    action: 'If a zone turns Yellow, spot‑check pH there.',
  },
  {
    title: 'A small drainage problem can become a big yield problem.',
    body: 'If one zone stays wet longer than the rest, roots struggle quietly. CPDE flags it as variance long before the plant shows stress.',
    action: 'Check for standing water after irrigation.',
  },
  {
    title: 'Uniform water matters more than “more water.”',
    body: 'Over‑watering one strip and under‑watering another creates uneven growth. CPDE rewards consistency, not excess.',
    action: 'Look for blocked nozzles or uneven spray.',
  },
  {
    title: 'Heat pockets can form inside the same field.',
    body: 'Trees, slope, and wind can create warmer corners. Those corners lose moisture faster, even when the whole field feels fine.',
    action: 'Check the Red/Yellow zones near field edges.',
  },
]

export function getEducationCardForDay(dayNumber = new Date().getDate()) {
  return educationCards[dayNumber % educationCards.length]
}
