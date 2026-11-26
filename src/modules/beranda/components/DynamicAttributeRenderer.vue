<template>
  <div v-if="!isEmptyAttributeValue(data)" class="dyn-attr">
    <!-- Depth guard to avoid excessive or cyclic recursion -->
    <div v-if="depth >= maxDepth" class="dyn-attr__depth-limit">
      <span class="dyn-attr__fallback">{{ String(data) }}</span>
    </div>

    <!-- 1. Primitive Value (String, Number, Boolean) -->
    <template v-else-if="classification === 'primitive'">
      <!-- Boolean indicator -->
      <span
        v-if="typeof data === 'boolean'"
        class="dyn-attr__bool"
        :class="data ? 'dyn-attr__bool--yes' : 'dyn-attr__bool--no'"
      >
        <q-icon :name="data ? 'check_circle' : 'cancel'" size="1rem" aria-hidden="true" />
        <span>{{ data ? 'Ya' : 'Tidak' }}</span>
      </span>

      <!-- Number value -->
      <span v-else-if="typeof data === 'number'" class="dyn-attr__number">
        {{ data.toLocaleString('id-ID') }}
      </span>

      <!-- String value -->
      <span v-else class="dyn-attr__string">{{ data }}</span>
    </template>

    <!-- 2. Array of Primitives (Strings/Numbers/Booleans) -->
    <div v-else-if="classification === 'array-primitive'" class="dyn-attr__chips">
      <span
        v-for="(item, idx) in cleanArray(data)"
        :key="idx"
        class="dyn-attr__chip"
      >
        <template v-if="typeof item === 'boolean'">
          <q-icon :name="item ? 'check' : 'close'" size="0.85rem" aria-hidden="true" />
          {{ item ? 'Ya' : 'Tidak' }}
        </template>
        <template v-else-if="typeof item === 'number'">
          {{ item.toLocaleString('id-ID') }}
        </template>
        <template v-else>
          {{ item }}
        </template>
      </span>
    </div>

    <!-- 3. Array of Objects (e.g. list of toppings, variations) -->
    <div v-else-if="classification === 'array-object'" class="dyn-attr__subcards">
      <div
        v-for="(elem, idx) in cleanArray(data)"
        :key="idx"
        class="dyn-attr__subcard"
      >
        <div class="dyn-attr__subcard-badge">#{{ idx + 1 }}</div>
        <DynamicAttributeRenderer
          :data="elem"
          :depth="depth + 1"
          :max-depth="maxDepth"
        />
      </div>
    </div>

    <!-- 4. Object (Key-Value map) -->
    <template v-else-if="classification === 'object'">
      <!-- Top Level (depth === 0): Section Groups -->
      <div v-if="depth === 0" class="dyn-attr__root-groups">
        <section
          v-for="[key, val] in cleanEntries(data)"
          :key="key"
          class="dyn-attr__group"
        >
          <header class="dyn-attr__group-header">
            <span class="dyn-attr__group-dot" aria-hidden="true"></span>
            <h4 class="dyn-attr__group-title">{{ humanizeKey(key) }}</h4>
          </header>
          <div class="dyn-attr__group-body">
            <DynamicAttributeRenderer
              :data="val"
              :depth="depth + 1"
              :max-depth="maxDepth"
              :node-key="key"
            />
          </div>
        </section>
      </div>

      <!-- Nested Object (depth > 0): Definition Table or Mixed Block -->
      <dl v-else class="dyn-attr__dl">
        <div
          v-for="[key, val] in cleanEntries(data)"
          :key="key"
          class="dyn-attr__row"
          :class="{ 'dyn-attr__row--block': classifyAttributeValue(val) === 'object' || classifyAttributeValue(val) === 'array-object' }"
        >
          <dt class="dyn-attr__dt">{{ humanizeKey(key) }}</dt>
          <dd class="dyn-attr__dd">
            <DynamicAttributeRenderer
              :data="val"
              :depth="depth + 1"
              :max-depth="maxDepth"
              :node-key="key"
            />
          </dd>
        </div>
      </dl>
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import {
  classifyAttributeValue,
  cleanAttributeEntries,
  humanizeKey,
  isEmptyAttributeValue,
} from 'src/shared/utils/attribute-helpers.js'

defineOptions({ name: 'DynamicAttributeRenderer' })

const props = defineProps({
  data: {
    type: [Object, Array, String, Number, Boolean],
    default: null,
  },
  depth: {
    type: Number,
    default: 0,
  },
  maxDepth: {
    type: Number,
    default: 8,
  },
  nodeKey: {
    type: [String, Number],
    default: '',
  },
})

const classification = computed(() => classifyAttributeValue(props.data))

function cleanEntries(obj) {
  return cleanAttributeEntries(obj)
}

function cleanArray(arr) {
  if (!Array.isArray(arr)) return []
  return arr.filter((item) => !isEmptyAttributeValue(item))
}
</script>

<style scoped lang="scss">
.dyn-attr {
  font-size: 0.88rem;
  line-height: 1.5;
  color: var(--temuka-ink);
}

.dyn-attr__depth-limit {
  padding: 0.35rem 0.6rem;
  border-radius: 0.4rem;
  background: var(--temuka-ivory);
  font-size: 0.78rem;
  color: var(--temuka-muted);
}

// 1. Primitive styles
.dyn-attr__bool {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.2rem 0.55rem;
  border-radius: 99px;
  font-size: 0.78rem;
  font-weight: 700;

  &--yes {
    background: rgba(35, 122, 82, 0.12);
    color: var(--temuka-success, #237a52);
  }

  &--no {
    background: rgba(181, 71, 71, 0.12);
    color: var(--temuka-error, #b54747);
  }
}

.dyn-attr__number {
  font-weight: 700;
  color: var(--temuka-primary);
}

.dyn-attr__string {
  color: var(--temuka-ink);
}

// 2. Chip array styles
.dyn-attr__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  margin-top: 0.15rem;
}

.dyn-attr__chip {
  display: inline-flex;
  align-items: center;
  gap: 0.3rem;
  padding: 0.25rem 0.65rem;
  border-radius: 99px;
  background: var(--temuka-ivory);
  border: 1px solid var(--temuka-border);
  color: var(--temuka-ink);
  font-size: 0.8rem;
  font-weight: 600;
  line-height: 1.3;
}

// 3. Subcard array styles
.dyn-attr__subcards {
  display: grid;
  gap: 0.65rem;
  margin-top: 0.25rem;
}

.dyn-attr__subcard {
  position: relative;
  padding: 0.85rem 1rem;
  border-radius: 0.75rem;
  border: 1px solid var(--temuka-border);
  background: #fbf9f4;
}

.dyn-attr__subcard-badge {
  display: inline-block;
  margin-bottom: 0.4rem;
  padding: 0.15rem 0.45rem;
  border-radius: 0.35rem;
  background: rgba(17, 105, 94, 0.12);
  color: var(--temuka-primary);
  font-size: 0.72rem;
  font-weight: 750;
}

// 4. Object root groups (depth === 0)
.dyn-attr__root-groups {
  display: flex;
  flex-direction: column;
  gap: 1.15rem;
}

.dyn-attr__group {
  border-radius: 0.85rem;
  border: 1px solid var(--temuka-border);
  background: var(--temuka-surface);
  overflow: hidden;
}

.dyn-attr__group-header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem 1rem;
  border-bottom: 1px solid var(--temuka-border);
  background: var(--temuka-ivory);
}

.dyn-attr__group-dot {
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background: var(--temuka-gold);
}

.dyn-attr__group-title {
  margin: 0;
  font-size: 0.92rem;
  font-weight: 780;
  color: var(--temuka-ink);
  letter-spacing: -0.01em;
}

.dyn-attr__group-body {
  padding: 0.85rem 1rem;
}

// 5. Nested definition list (depth > 0)
.dyn-attr__dl {
  margin: 0;
  display: flex;
  flex-direction: column;
}

.dyn-attr__row {
  display: grid;
  grid-template-columns: minmax(7rem, 0.45fr) minmax(0, 1fr);
  gap: 0.85rem;
  align-items: baseline;
  padding-block: 0.55rem;
  border-bottom: 1px dashed var(--temuka-border);

  &:last-child {
    border-bottom: none;
    padding-bottom: 0;
  }

  &:first-child {
    padding-top: 0;
  }

  &--block {
    grid-template-columns: 1fr;
    gap: 0.35rem;
  }
}

.dyn-attr__dt {
  margin: 0;
  font-size: 0.82rem;
  font-weight: 650;
  color: var(--temuka-muted);
}

.dyn-attr__dd {
  margin: 0;
  min-width: 0;
  font-weight: 600;
  color: var(--temuka-ink);
}

@media (max-width: 599.98px) {
  .dyn-attr__row {
    grid-template-columns: 1fr;
    gap: 0.2rem;
  }
}
</style>
