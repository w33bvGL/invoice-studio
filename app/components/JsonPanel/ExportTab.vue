<script setup lang="ts">
import { useInvoiceStore } from '~/stores/invoice'

const store = useInvoiceStore()
const copied = ref(false)

const exportJson = computed(() => JSON.stringify(store.data, null, 2))

async function copyJson() {
  try {
    await navigator.clipboard.writeText(exportJson.value)
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch {}
}

function downloadJson() {
  store.exportJsonFile()
}
</script>

<template>
  <div class="tab-content">
    <div class="actions-row">
      <span class="meta-info font-mono">invoice-{{ store.data.invoiceNo }}.json</span>
      <div class="btn-group">
        <UiButton variant="ghost" size="sm" @click="downloadJson">
          <Icon name="heroicons:arrow-down-tray" class="btn-icon" />
          {{ $t('jsonPanel.download') }}
        </UiButton>
        <UiButton variant="secondary" size="sm" @click="copyJson">
          <Icon :name="copied ? 'heroicons:check' : 'heroicons:clipboard'" class="btn-icon" />
          {{ copied ? $t('jsonPanel.copied') : $t('jsonPanel.copy') }}
        </UiButton>
      </div>
    </div>
    <pre class="code-view font-mono">{{ exportJson }}</pre>
  </div>
</template>

<style scoped>
.tab-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  height: 100%;
}

.actions-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.btn-group {
  display: flex;
  gap: var(--space-xs);
}

.btn-icon {
  width: 14px;
  height: 14px;
  margin-right: 2px;
}

.meta-info {
  font-size: var(--font-xs);
  color: var(--text-muted);
}

.code-view {
  flex: 1;
  background-color: var(--bg-body);
  border: 1px solid var(--border-color);
  padding: var(--space-md);
  border-radius: var(--radius-base);
  font-size: var(--font-xs);
  overflow: auto;
  white-space: pre-wrap;
  color: var(--text-main);
  min-height: 0;
}
</style>
