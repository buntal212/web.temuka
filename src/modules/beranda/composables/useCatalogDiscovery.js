import { ref } from 'vue'

export function useCatalogDiscovery(options = {}) {
  const apiBaseUrl =
    options.baseUrl ?? (import.meta.env?.VITE_API_BASE_URL?.trim() || 'http://127.0.0.1:8020')

  const featuredItems = ref([])
  const latestItems = ref([])
  const isLoading = ref(false)
  const isLoaded = ref(false)
  const discoveryError = ref(null)
  const isPartial = ref(false)
  const isStale = ref(false)
  const sourcesMeta = ref({
    successful: [],
    failed: [],
    unsupported: [],
  })

  async function fetchDiscovery(params = {}) {
    isLoading.value = true
    discoveryError.value = null

    const featuredLimit = params.featuredLimit ?? 10
    const latestLimit = params.latestLimit ?? 10

    const queryParams = new URLSearchParams({
      featured_limit: String(featuredLimit),
      latest_limit: String(latestLimit),
    })

    const endpoint = `${apiBaseUrl.replace(/\/+$/, '')}/api/v1/catalog/discovery?${queryParams.toString()}`

    try {
      const response = await fetch(endpoint, {
        method: 'GET',
        headers: {
          Accept: 'application/json',
        },
      })

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`)
      }

      const json = await response.json()
      featuredItems.value = Array.isArray(json.data?.featured) ? json.data.featured : []
      latestItems.value = Array.isArray(json.data?.latest) ? json.data.latest : []
      isPartial.value = Boolean(json.meta?.partial)
      isStale.value = Boolean(json.meta?.stale)
      sourcesMeta.value = json.meta?.sources || { successful: [], failed: [], unsupported: [] }
      isLoaded.value = true
    } catch {
      discoveryError.value =
        'Gagal memuat katalog rekomendasi. Periksa koneksi internet Anda atau coba beberapa saat lagi.'
      isLoaded.value = true
    } finally {
      isLoading.value = false
    }
  }

  return {
    featuredItems,
    latestItems,
    isLoading,
    isLoaded,
    discoveryError,
    isPartial,
    isStale,
    sourcesMeta,
    fetchDiscovery,
  }
}
