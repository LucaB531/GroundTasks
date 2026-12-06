// Format rules from the spec. An empty value passes these checks; which
// fields are required is declared in db/models.js.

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
