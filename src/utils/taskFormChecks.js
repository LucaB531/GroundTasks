import { NEW_TASK_FIELDS, NEW_TASK_FIELD_ORDER } from '../constants/newTaskFields'
import { missingRequiredField } from '../db/models'
import { isValidIata, isValidStand, STAND_MIN, STAND_MAX } from './validation'

// Shared by the new task form and the edit task form.

// The quick fields (airport, stand, flight number) of a task type, in its
// order, each with its label for that type (Destination or Origin).
export function quickFields(type) {
  return NEW_TASK_FIELD_ORDER[type].map((name) => {
    const field = NEW_TASK_FIELDS[name]
    const label = typeof field.label === 'string' ? field.label : field.label[type]
    return { ...field, name, label }
  })
}

// Errors of the quick fields, in UForm's format ({ name, message }): the
// type's required field missing, or an airport or stand in the wrong format.
export function quickFieldErrors(values, type) {
  const errors = []
  const missing = missingRequiredField({ ...values, type })
  if (missing) {
    errors.push({ name: missing, message: 'Required' })
  }
  if (!isValidIata(values.airport)) {
    errors.push({ name: 'airport', message: 'Enter 3 letters' })
  }
  if (!isValidStand(values.stand)) {
    errors.push({ name: 'stand', message: `Enter a stand from ${STAND_MIN} to ${STAND_MAX}` })
  }
  return errors
}
