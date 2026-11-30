/**
 * Utility functions for validating coordinates and generating Google Maps URLs.
 */

/**
 * Validates whether latitude and longitude are valid numbers within geographic boundaries.
 * - Latitude must be a finite number in [-90, 90]
 * - Longitude must be a finite number in [-180, 180]
 *
 * @param {any} latitude
 * @param {any} longitude
 * @returns {boolean}
 */
export function isValidCoordinate(latitude, longitude) {
  if (latitude === null || latitude === undefined || longitude === null || longitude === undefined) {
    return false
  }

  // Reject boolean, arrays, objects
  if (typeof latitude !== 'number' && typeof latitude !== 'string') {
    return false
  }
  if (typeof longitude !== 'number' && typeof longitude !== 'string') {
    return false
  }

  // Reject empty string or whitespace
  if (typeof latitude === 'string' && latitude.trim() === '') {
    return false
  }
  if (typeof longitude === 'string' && longitude.trim() === '') {
    return false
  }

  const lat = Number(latitude)
  const lon = Number(longitude)

  if (!Number.isFinite(lat) || !Number.isFinite(lon)) {
    return false
  }

  if (lat < -90 || lat > 90) {
    return false
  }

  if (lon < -180 || lon > 180) {
    return false
  }

  return true
}

/**
 * Generates a Google Maps URL for the given coordinates, or null if invalid.
 * Format: https://www.google.com/maps/search/?api=1&query=${lat},${lon}
 *
 * @param {any} latitude
 * @param {any} longitude
 * @returns {string|null}
 */
export function getGoogleMapsUrl(latitude, longitude) {
  if (!isValidCoordinate(latitude, longitude)) {
    return null
  }
  const lat = Number(latitude)
  const lon = Number(longitude)
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`
}

/**
 * Generic alias for map URL generator.
 */
export const getMapUrl = getGoogleMapsUrl
