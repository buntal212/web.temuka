/**
 * Helper utilities for parsing and rendering dynamic catalog attributes generically.
 */

/**
 * Transforms a snake_case, kebab-case, or camelCase key into a human-readable title.
 * e.g., 'waktu_penyajian_menit' -> 'Waktu Penyajian Menit'
 *       'status_halal'          -> 'Status Halal'
 *       'suhuMaksimalCelsius'   -> 'Suhu Maksimal Celsius'
 *
 * @param {string|number} key
 * @returns {string}
 */
export function humanizeKey(key) {
  if (key == null) return ''
  const str = String(key).trim()
  if (!str) return ''

  // If already pure numeric index (e.g. array index 0, 1), format as item index
  if (/^\d+$/.test(str)) {
    return `#${Number(str) + 1}`
  }

  // Split on underscores, hyphens, or camelCase transitions
  const words = str
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .split(/\s+/)
    .filter(Boolean)

  return words
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(' ')
}

/**
 * Checks whether an attribute value is considered empty and should be skipped.
 * Empty values: null, undefined, NaN, empty strings, empty arrays, empty objects.
 *
 * @param {any} val
 * @returns {boolean}
 */
export function isEmptyAttributeValue(val) {
  if (val === null || val === undefined) return true
  if (typeof val === 'string' && val.trim() === '') return true
  if (typeof val === 'number' && Number.isNaN(val)) return true
  if (Array.isArray(val)) {
    if (val.length === 0) return true
    return val.every((item) => isEmptyAttributeValue(item))
  }
  if (typeof val === 'object') {
    const keys = Object.keys(val)
    if (keys.length === 0) return true
    return keys.every((k) => isEmptyAttributeValue(val[k]))
  }
  return false
}

/**
 * Classifies an attribute node type:
 * - 'primitive': string, number, boolean
 * - 'array-primitive': array of strings / numbers / booleans
 * - 'array-object': array of objects
 * - 'object': key-value object
 * - 'empty': null, undefined, empty string/array/object
 *
 * @param {any} val
 * @returns {'primitive'|'array-primitive'|'array-object'|'object'|'empty'}
 */
export function classifyAttributeValue(val) {
  if (isEmptyAttributeValue(val)) return 'empty'

  if (typeof val === 'string' || typeof val === 'number' || typeof val === 'boolean') {
    return 'primitive'
  }

  if (Array.isArray(val)) {
    const validItems = val.filter((item) => !isEmptyAttributeValue(item))
    if (validItems.length === 0) return 'empty'

    // If any item is an object, classify as array-object
    const hasObject = validItems.some((item) => typeof item === 'object' && item !== null)
    return hasObject ? 'array-object' : 'array-primitive'
  }

  if (typeof val === 'object' && val !== null) {
    return 'object'
  }

  return 'primitive'
}

/**
 * Filter an object's entries, omitting any keys whose values are empty.
 *
 * @param {object} obj
 * @returns {Array<[string, any]>}
 */
export function cleanAttributeEntries(obj) {
  if (!obj || typeof obj !== 'object' || Array.isArray(obj)) return []
  return Object.entries(obj).filter(([, val]) => !isEmptyAttributeValue(val))
}
