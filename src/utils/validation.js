// Field rules from the spec. An empty value is always valid:
// every field can be left empty and filled in later.

export const STAND_MIN = 100
export const STAND_MAX = 999

export function isValidIata(value) {
  return !value || /^[A-Z]{3}$/.test(value)
}

export function isValidStand(value) {
  if (!value) return true
  const stand = Number(value)
  return Number.isInteger(stand) && stand >= STAND_MIN && stand <= STAND_MAX
}
