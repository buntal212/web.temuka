import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { isValidCoordinate, getGoogleMapsUrl, getMapUrl } from '../src/shared/utils/location-helpers.js'

describe('Location Helpers & Google Maps Display Logic', () => {
  describe('isValidCoordinate', () => {
    it('returns true for valid finite coordinates within global boundaries', () => {
      // Larissama / Yogyakarta coordinates
      assert.equal(isValidCoordinate(-7.797068, 110.370529), true)
      assert.equal(isValidCoordinate(-7.7577204, 113.2310934), true)

      // Extreme valid boundaries
      assert.equal(isValidCoordinate(90, 180), true)
      assert.equal(isValidCoordinate(-90, -180), true)
      assert.equal(isValidCoordinate(0, 0), true)

      // Valid numeric string representations
      assert.equal(isValidCoordinate('-7.7577204', '113.2310934'), true)
      assert.equal(isValidCoordinate('0', '0'), true)
    })

    it('returns false when coordinates are null or undefined', () => {
      assert.equal(isValidCoordinate(null, null), false)
      assert.equal(isValidCoordinate(undefined, undefined), false)
      assert.equal(isValidCoordinate(-7.797068, null), false)
      assert.equal(isValidCoordinate(null, 110.370529), false)
      assert.equal(isValidCoordinate(-7.797068, undefined), false)
      assert.equal(isValidCoordinate(undefined, 110.370529), false)
    })

    it('returns false for out-of-bounds coordinates', () => {
      // Latitude out of [-90, 90]
      assert.equal(isValidCoordinate(90.0001, 110), false)
      assert.equal(isValidCoordinate(-90.0001, 110), false)
      assert.equal(isValidCoordinate(150, 110), false)
      assert.equal(isValidCoordinate(-120, 110), false)

      // Longitude out of [-180, 180]
      assert.equal(isValidCoordinate(0, 180.0001), false)
      assert.equal(isValidCoordinate(0, -180.0001), false)
      assert.equal(isValidCoordinate(0, 200), false)
      assert.equal(isValidCoordinate(0, -250), false)
    })

    it('returns false for non-numeric, non-finite, or malformed values', () => {
      assert.equal(isValidCoordinate(NaN, 110), false)
      assert.equal(isValidCoordinate(0, NaN), false)
      assert.equal(isValidCoordinate(Infinity, 110), false)
      assert.equal(isValidCoordinate(0, -Infinity), false)

      // Malformed strings
      assert.equal(isValidCoordinate('invalid', 110), false)
      assert.equal(isValidCoordinate(0, 'invalid'), false)
      assert.equal(isValidCoordinate('', ''), false)
      assert.equal(isValidCoordinate('   ', '   '), false)

      // Booleans and objects
      assert.equal(isValidCoordinate(true, 110), false)
      assert.equal(isValidCoordinate(0, false), false)
      assert.equal(isValidCoordinate({}, []), false)
    })
  })

  describe('getGoogleMapsUrl', () => {
    it('generates valid Google Maps URL for valid coordinates in correct order', () => {
      const lat = -7.7577204
      const lon = 113.2310934
      const expectedUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`

      const actualUrl = getGoogleMapsUrl(lat, lon)
      assert.equal(actualUrl, expectedUrl)
      assert.equal(
        actualUrl,
        'https://www.google.com/maps/search/?api=1&query=-7.7577204,113.2310934',
      )
      assert.equal(getGoogleMapsUrl(String(lat), String(lon)), expectedUrl)

      // Generic alias verification
      assert.equal(getMapUrl(lat, lon), expectedUrl)
    })

    it('processes positive and negative coordinates correctly', () => {
      // Both negative
      assert.equal(
        getGoogleMapsUrl(-10.5, -45.2),
        'https://www.google.com/maps/search/?api=1&query=-10.5,-45.2',
      )
      // Negative lat, positive lon (typical Indonesia)
      assert.equal(
        getGoogleMapsUrl(-7.797068, 110.370529),
        'https://www.google.com/maps/search/?api=1&query=-7.797068,110.370529',
      )
      // Positive lat, negative lon
      assert.equal(
        getGoogleMapsUrl(40.7128, -74.006),
        'https://www.google.com/maps/search/?api=1&query=40.7128,-74.006',
      )
      // Both positive
      assert.equal(
        getGoogleMapsUrl(35.6762, 139.6503),
        'https://www.google.com/maps/search/?api=1&query=35.6762,139.6503',
      )
    })

    it('ensures URL does NOT point to OpenStreetMap', () => {
      const url = getGoogleMapsUrl(-7.7577204, 113.2310934)
      assert.ok(url.startsWith('https://www.google.com/maps/search/?api=1&query='))
      assert.equal(url.includes('openstreetmap.org'), false)
    })

    it('returns null when coordinates are null or undefined', () => {
      assert.equal(getGoogleMapsUrl(null, null), null)
      assert.equal(getGoogleMapsUrl(undefined, undefined), null)
      assert.equal(getGoogleMapsUrl(-7.797068, null), null)
      assert.equal(getGoogleMapsUrl(null, 110.370529), null)
    })

    it('returns null for out-of-range coordinates', () => {
      assert.equal(getGoogleMapsUrl(95, 110), null)
      assert.equal(getGoogleMapsUrl(-95, 110), null)
      assert.equal(getGoogleMapsUrl(-7.797068, 200), null)
      assert.equal(getGoogleMapsUrl(-7.797068, -200), null)
    })

    it('returns null for NaN, Infinity, and malformed values', () => {
      assert.equal(getGoogleMapsUrl('abc', 'def'), null)
      assert.equal(getGoogleMapsUrl(NaN, NaN), null)
      assert.equal(getGoogleMapsUrl(Infinity, 110), null)
      assert.equal(getGoogleMapsUrl(0, -Infinity), null)
      assert.equal(getGoogleMapsUrl(true, false), null)
    })
  })

  describe('Catalog item provider.location display simulation', () => {
    it('generates Google Maps link when item.provider.location has valid coordinates', () => {
      const item = {
        name: 'Nasi Goreng Spesial',
        provider: {
          name: 'Warung Laris Manis',
          location: {
            address: 'Jl. Malioboro No. 12, Yogyakarta',
            latitude: -7.7577204,
            longitude: 113.2310934,
          },
        },
      }

      const mapUrl = getGoogleMapsUrl(
        item.provider.location.latitude,
        item.provider.location.longitude,
      )
      assert.equal(
        mapUrl,
        'https://www.google.com/maps/search/?api=1&query=-7.7577204,113.2310934',
      )
    })

    it('suppresses map link when item.provider.location coordinates are null', () => {
      const item = {
        name: 'Nasi Goreng Spesial',
        provider: {
          name: 'Warung Laris Manis',
          location: {
            address: 'Jl. Malioboro No. 12, Yogyakarta',
            latitude: null,
            longitude: null,
          },
        },
      }

      const mapUrl = getGoogleMapsUrl(
        item.provider.location.latitude,
        item.provider.location.longitude,
      )
      assert.equal(mapUrl, null)
    })

    it('suppresses map link when item has no location or provider', () => {
      const itemWithoutLocation = {
        name: 'Item Biasa',
        provider: {
          name: 'Warung Biasa',
        },
      }

      const mapUrl1 = getGoogleMapsUrl(
        itemWithoutLocation.provider.location?.latitude,
        itemWithoutLocation.provider.location?.longitude,
      )
      assert.equal(mapUrl1, null)

      const itemWithoutProvider = {
        name: 'Item Mandiri',
      }
      const mapUrl2 = getGoogleMapsUrl(
        itemWithoutProvider.provider?.location?.latitude,
        itemWithoutProvider.provider?.location?.longitude,
      )
      assert.equal(mapUrl2, null)
    })

    it('suppresses map link when item.provider.location has invalid coordinates', () => {
      const item = {
        name: 'Item Invalid Coordinates',
        provider: {
          name: 'Warung Fiktif',
          location: {
            address: 'Alamat Fiktif',
            latitude: 999.0,
            longitude: -999.0,
          },
        },
      }

      const mapUrl = getGoogleMapsUrl(
        item.provider.location.latitude,
        item.provider.location.longitude,
      )
      assert.equal(mapUrl, null)
    })
  })
})
