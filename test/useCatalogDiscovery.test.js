import { test, describe, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import { useCatalogDiscovery } from '../src/modules/beranda/composables/useCatalogDiscovery.js'

describe('useCatalogDiscovery Composable', () => {
  const originalFetch = globalThis.fetch

  afterEach(() => {
    globalThis.fetch = originalFetch
  })

  test('initializes with clean default state', () => {
    const {
      featuredItems,
      latestItems,
      isLoading,
      isLoaded,
      discoveryError,
      isPartial,
      isStale,
      sourcesMeta,
    } = useCatalogDiscovery()

    assert.deepEqual(featuredItems.value, [])
    assert.deepEqual(latestItems.value, [])
    assert.equal(isLoading.value, false)
    assert.equal(isLoaded.value, false)
    assert.equal(discoveryError.value, null)
    assert.equal(isPartial.value, false)
    assert.equal(isStale.value, false)
    assert.deepEqual(sourcesMeta.value, { successful: [], failed: [], unsupported: [] })
  })

  test('fetches and populates discovery items successfully', async () => {
    const mockPayload = {
      status: 'completed',
      data: {
        featured: [
          {
            id: 'larissama-1',
            name: 'Ayam Bakar Madu',
            price: { amount: 25000, currency: 'IDR' },
            availability: 'available',
            source: { code: 'larissama' },
          },
        ],
        latest: [
          {
            id: 'larissama-2',
            name: 'Es Cendol Durian',
            price: { amount: 12000, currency: 'IDR' },
            availability: 'available',
            source: { code: 'larissama' },
          },
        ],
      },
      meta: {
        partial: false,
        stale: false,
        sources: {
          successful: ['larissama'],
          failed: [],
          unsupported: [],
        },
      },
    }

    globalThis.fetch = async (url) => {
      assert.match(url, /\/api\/v1\/catalog\/discovery\?featured_limit=10&latest_limit=10/)
      return {
        ok: true,
        status: 200,
        json: async () => mockPayload,
      }
    }

    const {
      featuredItems,
      latestItems,
      isLoading,
      isLoaded,
      discoveryError,
      isPartial,
      isStale,
      sourcesMeta,
      fetchDiscovery,
    } = useCatalogDiscovery({ baseUrl: 'http://test-temuka' })

    await fetchDiscovery()

    assert.equal(isLoading.value, false)
    assert.equal(isLoaded.value, true)
    assert.equal(discoveryError.value, null)
    assert.equal(isPartial.value, false)
    assert.equal(isStale.value, false)
    assert.equal(featuredItems.value.length, 1)
    assert.equal(latestItems.value.length, 1)
    assert.equal(featuredItems.value[0].name, 'Ayam Bakar Madu')
    assert.equal(latestItems.value[0].name, 'Es Cendol Durian')
    assert.deepEqual(sourcesMeta.value.successful, ['larissama'])
  })

  test('handles partial failure and stale cache metadata', async () => {
    const mockPayload = {
      status: 'completed',
      data: {
        featured: [],
        latest: [],
      },
      meta: {
        partial: true,
        stale: true,
        sources: {
          successful: ['larissama'],
          failed: [{ source: 'laundry', error_code: 'SOURCE_TIMEOUT' }],
          unsupported: ['aset'],
        },
      },
    }

    globalThis.fetch = async () => ({
      ok: true,
      status: 200,
      json: async () => mockPayload,
    })

    const { isPartial, isStale, sourcesMeta, fetchDiscovery } = useCatalogDiscovery()

    await fetchDiscovery()

    assert.equal(isPartial.value, true)
    assert.equal(isStale.value, true)
    assert.deepEqual(sourcesMeta.value.unsupported, ['aset'])
  })

  test('handles HTTP error gracefully and sets discoveryError', async () => {
    globalThis.fetch = async () => ({
      ok: false,
      status: 503,
      json: async () => ({ status: 'error', message: 'Layanan terganggu' }),
    })

    const { isLoading, isLoaded, discoveryError, fetchDiscovery } = useCatalogDiscovery()

    await fetchDiscovery()

    assert.equal(isLoading.value, false)
    assert.equal(isLoaded.value, true)
    assert.ok(discoveryError.value)
    assert.match(discoveryError.value, /Gagal memuat katalog rekomendasi/)
  })
})
