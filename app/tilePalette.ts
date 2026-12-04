// Blue, navy, gold and black only. Picks one by the tile name so the same tile keeps the same colour.
const SETS = [
  'linear-gradient(135deg, #2F6BE0, #1D4ED8)',
  'linear-gradient(135deg, #1E3A8A, #0B1F4D)',
  'linear-gradient(135deg, #D8A83A, #A87D24)',
  'linear-gradient(135deg, #374151, #111827)',
]
export function tileGradient(label: string) {
  let h = 0
  for (const ch of label) h = (h * 31 + ch.charCodeAt(0)) >>> 0
  return SETS[h % SETS.length]
}

// Real photo for each learner Hub tile (matched by name, ignoring case and small wording differences).
const PHOTOS: [RegExp, string][] = [
  [/^request tutoring/, 'classroom'], [/^my bookings/, 'boy-calendar'], [/^my marks/, 'progress-girl'],
  [/^test (&|and) exam/, 'boy-highlight'], [/^files/, 'pair-papers'], [/^study packs/, 'binder-girl'],
  [/^video lessons/, 'video-lesson'], [/^question of the day/, 'boy-highlight2'], [/^homework help/, 'whiteboard-boy'],
  [/^my school/, 'school-gate'], [/^prizes/, 'certificate'], [/^parent link/, 'girl-desk'],
  [/^badges/, 'medal-girl'], [/^refer/, 'highfive-boys'],
]
export function tilePhoto(label: string): string | null {
  const l = label.trim().toLowerCase()
  for (const [re, p] of PHOTOS) if (re.test(l)) return `/photos/${p}.jpg`
  return null
}
