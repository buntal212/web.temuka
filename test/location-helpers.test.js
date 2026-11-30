import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { isValidCoordinate, getOsmMapUrl } from '../src/shared/utils/location-helpers.js'

describe('Location Helpers & Map Display Logic', () => {
  describe('isValidCoordinate', () => {
    it('returns true for valid finite coordinates within global boundaries', () => {
      // Larissama / Yogyakarta coordinates
      assert.equal(isValidCoordinate(-7.797068, 110.370529), true)

      // Extreme valid boundaries
      assert.equal(isValidCoordinate(90, 180), true)
      assert.equal(isValidCoordinate(-90, -180), true)
      assert.equal(isValidCoordinate(0, 0), true)

      // Valid numeric string representations
      assert.equal(isValidCoordinate('-7.797068', '110.370529'), true)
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

      // Longitude out of [-180, 180]
      assert.equal(isValidCoordinate(0, 180.0001), false)
      assert.equal(isValidCoordinate(0, -180.0001), false)
      assert.equal(isValidCoordinate(0, 200), false)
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

  describe('getOsmMapUrl', () => {
    it('generates valid OpenStreetMap URL for valid coordinates', () => {
      const lat = -7.797068
      const lon = 110.370529
      const expectedUrl = `https://www.openstreetmap.org/?mlat=${lat}&mlon=${lon}#map=16/${lat}/${lon}`

      assert.equal(getOsmMapUrl(lat, lon), expectedUrl)
      assert.equal(getOsmMapUrl(String(lat), String(lon)), expectedUrl)
    })

    it('returns null when coordinates are null or undefined', () => {
      assert.equal(getOsmMapUrl(null, null), null)
      assert.equal(getOsmMapUrl(undefined, undefined), null)
      assert.equal(getOsmMapUrl(-7.797068, null), null)
      assert.equal(getOsmMapUrl(null, 110.370529), null)
    })

    it('returns null for invalid coordinates', () => {
      assert.equal(getOsmMapUrl(95, 110), null)
      assert.equal(getOsmMapUrl(-7.797068, 200), null)
      assert.equal(getOsmMapUrl('abc', 'def'), null)
      assert.equal(getOsmMapUrl(NaN, NaN), null)
      assert.equal(getOsmMapUrl(true, false), null)
    })
  })

  describe('Catalog item provider.location display simulation', () => {
    it('generates map link when item.provider.location has valid coordinates', () => {
      const item = {
        name: 'Nasi Goreng Spesial',
        provider: {
          name: 'Warung Laris Manis',
          location: {
            address: 'Jl. Malioboro No. 12, Yogyakarta',
            latitude: -7.797068,
            longitude: 110.370529,
          },
        },
      }

      const mapUrl = getOsmMapUrl(
        item.provider.location.latitude,
        item.provider.location.longitude,
      )
      assert.equal(
        mapUrl,
        'https://www.openstreetmap.org/?mlat=-7.797068&mlon=110.370529#map=16/-7.797068/110.370529',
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

      const mapUrl = getOsmMapUrl(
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

      const mapUrl1 = getOsmMapUrl(
        itemWithoutLocation.provider.location?.latitude,
        itemWithoutLocation.provider.location?.longitude,
      )
      assert.equal(mapUrl1, null)

      const itemWithoutProvider = {
        name: 'Item Mandiri',
      }
      const mapUrl2 = getOsmMapUrl(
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

      const mapUrl = getOsmMapUrl(
        item.provider.location.latitude,
        item.provider.location.longitude,
      )
      assert.equal(mapUrl, null)
    })
  })
})
