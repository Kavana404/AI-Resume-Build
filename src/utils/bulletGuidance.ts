const ACTION_VERBS = [
  'built',
  'developed',
  'designed',
  'implemented',
  'led',
  'improved',
  'created',
  'optimized',
  'automated',
]

function startsWithActionVerb(line: string): boolean {
  const trimmed = line.trim()
  const firstWord = trimmed.split(/\s+/)[0]?.toLowerCase() ?? ''
  return ACTION_VERBS.some((v) => firstWord === v || firstWord.startsWith(v))
}

function hasNumericIndicator(text: string): boolean {
  return /\d|%|k\b|K\b|M\b|m\b|[\d,]+/.test(text)
}

export interface BulletGuidanceResult {
  needsVerb: boolean
  needsNumber: boolean
}

/** Analyze bullet text (multi-line). Returns guidance for the whole block. */
export function getBulletGuidance(text: string): BulletGuidanceResult {
  const lines = text
    .split(/\n/)
    .map((s) => s.trim())
    .filter(Boolean)
  if (lines.length === 0) return { needsVerb: false, needsNumber: false }
  const needsVerb = lines.some((line) => !startsWithActionVerb(line))
  const needsNumber = lines.some((line) => !hasNumericIndicator(line))
  return { needsVerb, needsNumber }
}
