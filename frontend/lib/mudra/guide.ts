// Reference data for the mudra guide and the reliability badges.
//
// Tiers come from the model's accuracy on an independent test set (photos from
// a different source than the training data). "accuracy" is that percentage;
// null means the mudra is supported but was never measured independently.

export type Tier = "reliable" | "good" | "experimental"

export type GuideMudra = {
  name: string
  gloss: string
  tier: Tier
  accuracy: number | null
  image: string | null
  illustration: string
}

export const TIERS: Record<Tier, { label: string; summary: string }> = {
  reliable: {
    label: "Reliable",
    summary: "Recognised correctly in about 70% or more of independent test photos.",
  },
  good: {
    label: "Good",
    summary: "Recognised correctly in roughly half to two-thirds of independent test photos.",
  },
  experimental: {
    label: "Experimental",
    summary:
      "Often confused with similar mudras, or not yet measured independently. Treat the result as a suggestion.",
  },
}

const img = (n: string) => `/images/mudra-guide/${n.toLowerCase()}.jpg`
const art = (n: string) => `/images/mudra-illustrations/${n.toLowerCase()}.jpg`

// Ordered best-recognised first.
export const MUDRAS: GuideMudra[] = [
  { name: "Kartarimukha", gloss: "Scissors face", tier: "reliable", accuracy: 87, image: img("Kartarimukha"), illustration: art("Kartarimukha") },
  { name: "Mayura", gloss: "Peacock", tier: "reliable", accuracy: 80, image: img("Mayura"), illustration: art("Mayura") },
  { name: "Trishula", gloss: "Trident", tier: "reliable", accuracy: 79, image: img("Trishula"), illustration: art("Trishula") },
  { name: "Mukula", gloss: "Bud", tier: "reliable", accuracy: 77, image: img("Mukula"), illustration: art("Mukula") },
  { name: "Ardhachandra", gloss: "Half-moon", tier: "reliable", accuracy: 74, image: img("Ardhachandra"), illustration: art("Ardhachandra") },
  { name: "Arala", gloss: "Bent, curved", tier: "reliable", accuracy: 73, image: img("Arala"), illustration: art("Arala") },
  { name: "Shukatunda", gloss: "Parrot's beak", tier: "reliable", accuracy: 72, image: img("Shukatunda"), illustration: art("Shukatunda") },
  { name: "Simhamukha", gloss: "Lion face", tier: "reliable", accuracy: 70, image: img("Simhamukha"), illustration: art("Simhamukha") },
  { name: "Ardhapathaka", gloss: "Half flag", tier: "good", accuracy: 69, image: img("Ardhapathaka"), illustration: art("Ardhapathaka") },
  { name: "Shikhara", gloss: "Peak", tier: "good", accuracy: 66, image: img("Shikhara"), illustration: art("Shikhara") },
  { name: "Mushti", gloss: "Fist", tier: "good", accuracy: 65, image: img("Mushti"), illustration: art("Mushti") },
  { name: "Kapittha", gloss: "Wood-apple", tier: "good", accuracy: 60, image: img("Kapittha"), illustration: art("Kapittha") },
  { name: "Pathaka", gloss: "Flag", tier: "good", accuracy: 55, image: img("Pathaka"), illustration: art("Pathaka") },
  { name: "Chandrakala", gloss: "Crescent moon", tier: "good", accuracy: 52, image: img("Chandrakala"), illustration: art("Chandrakala") },
  { name: "Suchi", gloss: "Needle", tier: "experimental", accuracy: 43, image: img("Suchi"), illustration: art("Suchi") },
  { name: "Tripathaka", gloss: "Three-part flag", tier: "experimental", accuracy: 42, image: img("Tripathaka"), illustration: art("Tripathaka") },
  { name: "Tamrachuda", gloss: "Rooster", tier: "experimental", accuracy: 39, image: img("Tamrachuda"), illustration: art("Tamrachuda") },
  { name: "Hamsasya", gloss: "Swan face", tier: "experimental", accuracy: 38, image: img("Hamsasya"), illustration: art("Hamsasya") },
  { name: "Sarpashirsha", gloss: "Snake head", tier: "experimental", accuracy: 36, image: img("Sarpashirsha"), illustration: art("Sarpashirsha") },
  { name: "Alapadma", gloss: "Full-bloomed lotus", tier: "experimental", accuracy: null, image: img("Alapadma"), illustration: art("Alapadma") },
  { name: "Samdamsha", gloss: "Pincers", tier: "experimental", accuracy: null, image: null, illustration: art("Samdamsha") },
]

export function tierOf(label: string | null | undefined): Tier | null {
  if (!label) return null
  return MUDRAS.find((m) => m.name === label)?.tier ?? null
}

export function mudraOf(label: string | null | undefined): GuideMudra | null {
  if (!label) return null
  return MUDRAS.find((m) => m.name === label) ?? null
}
