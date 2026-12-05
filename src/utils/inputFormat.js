// Clean up text typed into the quick input fields, as the user types.

// Flight number: uppercase, no spaces (e.g. "az 1234" → "AZ1234").
export function formatFlightNumber(value) {
  return String(value ?? '').toUpperCase().replace(/\s+/g, '')
}

// IATA airport code: uppercase letters only, at most 3.
export function formatIata(value) {
  return String(value ?? '').toUpperCase().replace(/[^A-Z]/g, '').slice(0, 3)
}

// Stand: digits only, at most 3.
export function formatStand(value) {
  return String(value ?? '').replace(/\D/g, '').slice(0, 3)
}
