<template>
  <q-dialog
    :model-value="modelValue"
    class="product-detail-dialog"
    position="standard"
    @update:model-value="$emit('update:modelValue', $event)"
  >
    <q-card v-if="item" class="dialog-card">
      <!-- Sticky / Header Bar -->
      <header class="dialog-card__header">
        <div class="dialog-card__header-titles">
          <span v-if="displayCategory" class="dialog-card__category-badge">
            {{ displayCategory }}
          </span>
          <span v-if="item.is_simulation" class="dialog-card__simulation-badge">
            <q-icon name="science" size="0.85rem" aria-hidden="true" />
            <span>Data Simulasi</span>
          </span>
        </div>
        <q-btn
          flat
          round
          dense
          icon="close"
          class="dialog-card__close-btn"
          aria-label="Tutup dialog detail produk"
          v-close-popup
        />
      </header>

      <q-card-section class="dialog-card__body q-pa-none">
        <!-- Product Hero Image -->
        <div class="dialog-card__media image-frame">
          <q-img
            v-if="displayImageUrl"
            :src="displayImageUrl"
            :alt="displayName"
            ratio="1.75"
            loading="lazy"
          >
            <template #error>
              <div class="dialog-card__image-fallback">
                <q-icon name="image_not_supported" size="2.5rem" aria-hidden="true" />
                <span>Gambar tidak dapat dimuat</span>
              </div>
            </template>
          </q-img>
          <div v-else class="dialog-card__image-fallback">
            <q-icon name="restaurant" size="2.5rem" aria-hidden="true" />
            <span>Ilustrasi Produk</span>
          </div>
        </div>

        <div class="dialog-card__content">
          <!-- Main Title & Price Row -->
          <div class="dialog-card__main-info">
            <div class="dialog-card__title-wrap">
              <h2 class="dialog-card__title">{{ displayName }}</h2>
              <span
                v-if="displayAvailability"
                class="dialog-card__avail-badge"
                :class="
                  isAvailable ? 'dialog-card__avail-badge--yes' : 'dialog-card__avail-badge--no'
                "
              >
                <q-icon :name="isAvailable ? 'check_circle' : 'remove_circle'" size="0.9rem" />
                {{ displayAvailability }}
              </span>
            </div>

            <div v-if="displayPrice" class="dialog-card__price">
              <span class="dialog-card__price-label">Harga:</span>
              <strong class="dialog-card__price-amount">{{ displayPrice }}</strong>
            </div>
          </div>

          <!-- Product Summary / Description -->
          <div v-if="displaySummary" class="dialog-card__summary">
            <p>{{ displaySummary }}</p>
          </div>

          <!-- Provider & Merchant Card -->
          <section
            v-if="displayProvider"
            class="dialog-card__provider-box"
            aria-labelledby="provider-title"
          >
            <div class="dialog-card__provider-header">
              <div class="dialog-card__provider-avatar">
                <q-icon name="storefront" size="1.3rem" aria-hidden="true" />
              </div>
              <div class="dialog-card__provider-meta">
                <h3 id="provider-title" class="dialog-card__provider-name">
                  {{ displayProvider }}
                </h3>
                <span class="dialog-card__provider-source">{{ displaySourceBadge }}</span>
              </div>
            </div>

            <div v-if="displayLocation || displayContact || osmMapUrl" class="dialog-card__provider-details">
              <div v-if="displayLocation" class="dialog-card__provider-row">
                <q-icon name="place" size="1.1rem" aria-hidden="true" />
                <span>{{ displayLocation }}</span>
              </div>
              <div v-if="osmMapUrl" class="dialog-card__provider-row dialog-card__provider-row--map">
                <q-icon name="explore" size="1.1rem" aria-hidden="true" />
                <a
                  :href="osmMapUrl"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="dialog-card__map-link"
                >
                  <span>Buka di Peta</span>
                  <q-icon name="open_in_new" size="0.85rem" class="q-ml-xs" aria-hidden="true" />
                </a>
              </div>
              <div v-if="displayContact" class="dialog-card__provider-row">
                <q-icon name="call" size="1.1rem" aria-hidden="true" />
                <span>{{ displayContact }}</span>
              </div>
            </div>
          </section>

          <!-- Dynamic Attributes Section -->
          <section
            v-if="hasAttributes"
            class="dialog-card__attributes-section"
            aria-labelledby="attributes-title"
          >
            <header class="dialog-card__section-header">
              <h3 id="attributes-title" class="dialog-card__section-title">
                <q-icon name="tune" size="1.15rem" class="q-mr-xs" aria-hidden="true" />
                Spesifikasi & Informasi Produk
              </h3>
              <p class="dialog-card__section-subtitle">
                Atribut di bawah ini diolah secara dinamis dari data katalog tanpa renderer spesifik
                aplikasi sumber.
              </p>
            </header>

            <DynamicAttributeRenderer :data="item.attributes" :depth="0" />
          </section>

          <!-- Simulation Notice Banner -->
          <div v-if="item.is_simulation" class="dialog-card__sim-notice" role="note">
            <q-icon name="info" size="1.2rem" />
            <div class="dialog-card__sim-text">
              <strong>Data Demonstrasi Pengujian</strong>
              <p>
                Produk ini ditampilkan untuk memvalidasi tampilan universal dan renderer atribut
                generik.
              </p>
            </div>
          </div>
        </div>
      </q-card-section>

      <!-- Dialog Footer -->
      <footer class="dialog-card__footer">
        <span class="dialog-card__footer-id">ID: {{ item.id || item.code || '-' }}</span>
        <q-btn
          unelevated
          color="primary"
          label="Tutup"
          class="dialog-card__btn-close"
          v-close-popup
        />
      </footer>
    </q-card>
  </q-dialog>
</template>

<script setup>
import { computed } from 'vue'
import DynamicAttributeRenderer from 'src/modules/beranda/components/DynamicAttributeRenderer.vue'
import { resolveSourceName } from 'src/shared/utils/source-helpers.js'
import { isEmptyAttributeValue } from 'src/shared/utils/attribute-helpers.js'
import { getOsmMapUrl } from 'src/shared/utils/location-helpers.js'

defineOptions({ name: 'ProductDetailDialog' })

const props = defineProps({
  modelValue: {
    type: Boolean,
    default: false,
  },
  item: {
    type: Object,
    default: null,
  },
})

defineEmits(['update:modelValue'])

const displayName = computed(() => props.item?.name || props.item?.offer?.name || 'Detail Produk')

const displayCategory = computed(() => {
  if (typeof props.item?.category === 'string' && props.item.category.trim()) {
    return props.item.category.trim()
  }
  return null
})

const displaySummary = computed(() => {
  return props.item?.summary || props.item?.description || null
})

const displayImageUrl = computed(() => {
  const img = props.item?.image
  if (!img) return null
  if (typeof img === 'object' && typeof img.url === 'string' && img.url.trim() !== '') {
    return img.url.trim()
  }
  if (typeof img === 'string' && img.trim() !== '') {
    return img.trim()
  }
  return null
})

const displayPrice = computed(() => {
  const price = props.item?.price
  if (!price) return null

  if (typeof price === 'string') {
    return price.trim() || null
  }

  if (typeof price === 'object' && typeof price.amount === 'number') {
    const currency = price.currency || 'IDR'
    if (currency === 'IDR') {
      return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0,
      }).format(price.amount)
    }
    return `${currency} ${price.amount.toLocaleString()}`
  }

  return null
})

const isAvailable = computed(() => {
  return props.item?.availability === 'available' || props.item?.availability === undefined
})

const displayAvailability = computed(() => {
  if (props.item?.availability === 'available') return 'Tersedia'
  if (props.item?.availability === 'unavailable') return 'Tidak tersedia'
  return null
})

const displayProvider = computed(() => {
  if (props.item?.provider && typeof props.item.provider === 'object') {
    return props.item.provider.name || ''
  }
  if (typeof props.item?.provider === 'string') {
    return props.item.provider
  }
  return ''
})

const displayLocation = computed(() => {
  if (props.item?.provider?.location?.address) {
    return props.item.provider.location.address
  }
  if (typeof props.item?.location === 'string') {
    return props.item.location
  }
  return null
})

const osmMapUrl = computed(() => {
  const loc = props.item?.provider?.location
  if (!loc || typeof loc !== 'object') {
    return null
  }
  return getOsmMapUrl(loc.latitude, loc.longitude)
})

const displayContact = computed(() => {
  const contact = props.item?.provider?.contact
  if (!contact) return null
  if (typeof contact === 'string') return contact
  const parts = []
  if (contact.phone) parts.push(`Telp: ${contact.phone}`)
  if (contact.whatsapp && contact.whatsapp !== contact.phone) parts.push(`WA: ${contact.whatsapp}`)
  return parts.join(' · ') || null
})

const displaySourceBadge = computed(() => {
  if (typeof props.item?.source?.name === 'string' && props.item.source.name.trim() !== '') {
    return `Sumber: ${props.item.source.name.trim()}`
  }
  if (props.item?.source?.code) {
    const resolved = resolveSourceName(props.item.source.code)
    return `Sumber: ${resolved}`
  }
  return props.item?.is_simulation ? 'Simulasi Katalog Temuka' : 'Katalog Temuka'
})

const hasAttributes = computed(() => {
  return Boolean(props.item?.attributes && !isEmptyAttributeValue(props.item.attributes))
})
</script>

<style scoped lang="scss">
.dialog-card {
  width: 100%;
  max-width: 680px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: var(--temuka-radius-card);
  background: var(--temuka-surface);
  color: var(--temuka-ink);
  box-shadow: 0 1.25rem 3rem rgba(0, 0, 0, 0.28);
}

.dialog-card__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  border-bottom: 1px solid var(--temuka-border);
  background: var(--temuka-surface);
  flex-shrink: 0;
}

.dialog-card__header-titles {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  flex-wrap: wrap;
}

.dialog-card__category-badge {
  padding: 0.25rem 0.65rem;
  border-radius: 99px;
  background: rgba(17, 105, 94, 0.1);
  color: var(--temuka-primary);
  font-size: 0.76rem;
  font-weight: 750;
}

.dialog-card__simulation-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.6rem;
  border-radius: 99px;
  background: rgba(245, 201, 107, 0.2);
  color: #a06e00;
  font-size: 0.74rem;
  font-weight: 750;
}

.dialog-card__close-btn {
  color: var(--temuka-muted);
  transition: color 140ms ease;

  &:hover {
    color: var(--temuka-ink);
  }
}

.dialog-card__body {
  overflow-y: auto;
  flex-grow: 1;
}

.dialog-card__media {
  position: relative;
  background: var(--temuka-ivory);
  border-bottom: 1px solid var(--temuka-border);
}

.dialog-card__image-fallback {
  display: flex;
  min-height: 12rem;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  background: var(--temuka-ivory);
  color: var(--temuka-muted);
  font-size: 0.85rem;
  font-weight: 600;
}

.dialog-card__content {
  padding: 1.35rem 1.45rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.35rem;
}

.dialog-card__main-info {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1.25rem;
}

.dialog-card__title-wrap {
  flex-grow: 1;
}

.dialog-card__title {
  margin: 0;
  font-size: clamp(1.25rem, 3.5vw, 1.55rem);
  font-weight: 780;
  line-height: 1.25;
  color: var(--temuka-ink);
  letter-spacing: -0.02em;
}

.dialog-card__avail-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  margin-top: 0.45rem;
  font-size: 0.78rem;
  font-weight: 700;

  &--yes {
    color: var(--temuka-success, #237a52);
  }

  &--no {
    color: var(--temuka-error, #b54747);
  }
}

.dialog-card__price {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  flex-shrink: 0;
}

.dialog-card__price-label {
  font-size: 0.72rem;
  color: var(--temuka-muted);
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.dialog-card__price-amount {
  font-size: clamp(1.2rem, 3vw, 1.45rem);
  color: var(--temuka-primary);
  font-weight: 800;
  white-space: nowrap;
}

.dialog-card__summary p {
  margin: 0;
  font-size: 0.94rem;
  line-height: 1.65;
  color: #3b4b47;
}

// Provider Card
.dialog-card__provider-box {
  padding: 0.95rem 1.15rem;
  border-radius: 0.85rem;
  border: 1px solid var(--temuka-border);
  background: var(--temuka-ivory);
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
}

.dialog-card__provider-header {
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.dialog-card__provider-avatar {
  width: 2.25rem;
  height: 2.25rem;
  border-radius: 50%;
  background: var(--temuka-surface);
  border: 1px solid var(--temuka-border);
  display: grid;
  place-items: center;
  color: var(--temuka-primary);
  flex-shrink: 0;
}

.dialog-card__provider-meta {
  min-width: 0;
}

.dialog-card__provider-name {
  margin: 0;
  font-size: 0.95rem;
  font-weight: 750;
  color: var(--temuka-ink);
}

.dialog-card__provider-source {
  font-size: 0.75rem;
  color: var(--temuka-muted);
  font-weight: 600;
}

.dialog-card__provider-details {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding-top: 0.45rem;
  border-top: 1px dashed var(--temuka-border);
}

.dialog-card__provider-row {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  font-size: 0.82rem;
  color: var(--temuka-muted);

  .q-icon {
    color: var(--temuka-primary);
    flex-shrink: 0;
  }
}

.dialog-card__map-link {
  display: inline-flex;
  align-items: center;
  color: var(--temuka-primary);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
  transition: color 150ms ease;

  &:hover {
    color: var(--temuka-accent, #0b453e);
  }

  &:focus-visible {
    outline: 2px solid var(--temuka-focus);
    outline-offset: 2px;
  }
}

// Attributes Section
.dialog-card__attributes-section {
  display: flex;
  flex-direction: column;
  gap: 0.85rem;
  padding-top: 0.5rem;
}

.dialog-card__section-header {
  margin-bottom: 0.25rem;
}

.dialog-card__section-title {
  margin: 0;
  font-size: 1.05rem;
  font-weight: 780;
  color: var(--temuka-ink);
  letter-spacing: -0.01em;
  display: flex;
  align-items: center;
}

.dialog-card__section-subtitle {
  margin: 0.35rem 0 0;
  font-size: 0.82rem;
  color: var(--temuka-muted);
  line-height: 1.45;
}

// Sim Notice
.dialog-card__sim-notice {
  display: flex;
  align-items: flex-start;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  background: rgba(245, 201, 107, 0.15);
  border: 1px solid rgba(245, 201, 107, 0.4);
  color: #7d5900;
  font-size: 0.82rem;
  line-height: 1.4;

  .q-icon {
    flex-shrink: 0;
    margin-top: 0.1rem;
  }
}

.dialog-card__sim-text strong {
  display: block;
  font-weight: 750;
  margin-bottom: 0.15rem;
}

.dialog-card__sim-text p {
  margin: 0;
  color: #614600;
}

// Footer
.dialog-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0.85rem 1.25rem;
  border-top: 1px solid var(--temuka-border);
  background: var(--temuka-surface);
  flex-shrink: 0;
}

.dialog-card__footer-id {
  font-size: 0.76rem;
  color: var(--temuka-muted);
  font-family: monospace;
}

.dialog-card__btn-close {
  min-width: 5.5rem;
  border-radius: 0.6rem;
  font-weight: 700;
}

@media (max-width: 599.98px) {
  .dialog-card {
    max-height: 94vh;
    border-radius: 1rem;
  }

  .dialog-card__content {
    padding: 1.1rem;
    gap: 1.15rem;
  }

  .dialog-card__main-info {
    flex-direction: column;
    gap: 0.75rem;
  }

  .dialog-card__price {
    align-items: flex-start;
  }
}
</style>
