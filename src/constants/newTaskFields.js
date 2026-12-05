import { TASK_TYPES } from './taskTypes'
import { formatFlightNumber, formatIata, formatStand } from '../utils/inputFormat'

// Quick fields of the new task form.
export const NEW_TASK_FIELDS = Object.freeze({
  flightNumber: {
    label: 'Flight number',
    placeholder: 'AZ1234',
    format: formatFlightNumber,
    inputAttrs: { autocapitalize: 'characters' },
  },
  airport: {
    // A departure goes to a destination, an arrival comes from an origin.
    label: { [TASK_TYPES.DEPARTURE]: 'Destination', [TASK_TYPES.ARRIVAL]: 'Origin' },
    placeholder: 'FCO',
    format: formatIata,
    inputAttrs: { autocapitalize: 'characters' },
  },
  stand: {
    label: 'Stand',
    placeholder: '205',
    format: formatStand,
    inputAttrs: { inputmode: 'numeric' },
  },
})

// Field order per task type: the most relevant field comes first, so it is
// the one filled in even when the others are left empty.
export const NEW_TASK_FIELD_ORDER = Object.freeze({
  [TASK_TYPES.DEPARTURE]: ['airport', 'stand', 'flightNumber'],
  [TASK_TYPES.ARRIVAL]: ['stand', 'airport', 'flightNumber'],
})
