<script setup lang="ts">
import { useInvoiceStore } from '~/stores/invoice'

const store = useInvoiceStore()
const { t } = useI18n()

const mode = ref<'export' | 'import'>('export')
const importTabRef = ref<{ reset: () => void } | null>(null)

const tabs = computed(() => [
  { id: 'export' as const, label: t('jsonPanel.tabExport') },
  { id: 'import' as const, label: t('jsonPanel.tabImport') }
])

watch(
    () => store.showJsonPanel,
    (open) => {
      if (open) {
        mode.value = 'export'
        importTabRef.value?.reset()
      }
    }
)
</script>

<template>
  <Teleport to="body">
    <Transition name="backdrop-fade">
      <div
          v-if="store.showJsonPanel"
          class="backdrop"
          @click="store.closeJsonPanel()"
      />
    </Transition>

    <Transition name="drawer-slide">
      <div v-if="store.showJsonPanel" class="drawer" role="dialog" aria-modal="true" :aria-label="$t('jsonPanel.title')">
        <div class="drawer-header">
          <h4 class="drawer-title font-mono">{{ $t('jsonPanel.title') }}</h4>

          <div class="tabs">
            <button
                v-for="tab in tabs"
                :key="tab.id"
                :class="['tab-btn', { active: mode === tab.id }]"
                @click="mode = tab.id"
            >
              {{ tab.label }}
            </button>
          </div>

          <UiButton variant="ghost" size="sm" @click="store.closeJsonPanel()">✕</UiButton>
        </div>

        <div class="drawer-body">
          <Transition name="tab-fade" mode="out-in">
            <JsonPanelExportTab v-if="mode === 'export'" key="export" />
            <JsonPanelImportTab v-else ref="importTabRef" key="import" />
          </Transition>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.backdrop {
  position: fixed;
  inset: 0;
  z-index: calc(var(--z-modal) - 1);
  background-color: rgba(0, 0, 0, 0.4);
  backdrop-filter: blur(2px);
}

.backdrop-fade-enter-active,
.backdrop-fade-leave-active {
  transition: opacity 0.25s ease;
}
.backdrop-fade-enter-from,
.backdrop-fade-leave-to {
  opacity: 0;
}

.drawer {
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  z-index: var(--z-modal);
  width: 100%;
  max-width: 500px;
  background-color: var(--color-surface-overlay);
  border-left: 1px solid var(--border-color);
  display: flex;
  flex-direction: column;
  box-shadow: -8px 0 32px rgba(0, 0, 0, 0.08);
}

.drawer-slide-enter-active,
.drawer-slide-leave-active {
  transition: transform 0.3s cubic-bezier(0.32, 0.72, 0, 1);
}
.drawer-slide-enter-from,
.drawer-slide-leave-to {
  transform: translateX(100%);
}

.drawer-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: var(--space-base);
  border-bottom: 1px solid var(--border-color);
  flex-shrink: 0;
}

.drawer-title {
  font-size: var(--font-small);
}

.tabs {
  display: flex;
  background-color: var(--bg-body);
  padding: 2px;
  border-radius: var(--radius-base);
  border: 1px solid var(--border-color);
}

.tab-btn {
  padding: 0.25rem 0.75rem;
  font-size: var(--font-xs);
  font-weight: var(--weight-medium);
  border-radius: var(--radius-sm);
  color: var(--text-muted);
  transition: background-color 0.15s ease, color 0.15s ease;
}

.tab-btn.active {
  background-color: var(--color-surface-overlay);
  color: var(--text-main);
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.drawer-body {
  flex: 1;
  padding: var(--space-base);
  overflow-y: auto;
}

.tab-fade-enter-active,
.tab-fade-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}
.tab-fade-enter-from {
  opacity: 0;
  transform: translateY(4px);
}
.tab-fade-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}

@media print {
  .backdrop,
  .drawer {
    display: none !important;
  }
}
</style>
