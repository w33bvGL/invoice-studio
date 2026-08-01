<script setup lang="ts">
import { useInvoiceStore } from '~/stores/invoice'

const store = useInvoiceStore()
const { t } = useI18n()

const importText = ref('')
const importError = ref('')

function handleImport() {
  importError.value = ''
  try {
    const parsed = JSON.parse(importText.value)
    store.importJson(parsed)
    importText.value = ''
    store.closeJsonPanel()
  } catch {
    importError.value = t('jsonPanel.importError')
  }
}

defineExpose({ reset: () => { importText.value = ''; importError.value = '' } })
</script>

<template>
  <div class="tab-content">
    <UiTextArea
        v-model="importText"
        :placeholder="$t('jsonPanel.importPlaceholder')"
        :rows="12"
        class="font-mono"
    />

    <Transition name="error-fade">
      <div v-if="importError" class="error-box">{{ importError }}</div>
    </Transition>

    <div class="actions-row right">
      <UiButton
          variant="primary"
          :disabled="!importText.trim()"
          @click="handleImport"
      >
        {{ $t('jsonPanel.applyData') }}
      </UiButton>
    </div>
  </div>
</template>

<style scoped>
.tab-content {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
  height: 100%;
}

.actions-row.right {
  display: flex;
  justify-content: flex-end;
}

.error-box {
  background-color: oklch(95% 0.05 20);
  border: 1px solid oklch(60% 0.15 20);
  color: oklch(40% 0.15 20);
  padding: var(--space-sm);
  border-radius: var(--radius-base);
  font-size: var(--font-xs);
}

.error-fade-enter-active,
.error-fade-leave-active {
  transition: opacity 0.2s ease, max-height 0.2s ease;
  overflow: hidden;
  max-height: 100px;
}
.error-fade-enter-from,
.error-fade-leave-to {
  opacity: 0;
  max-height: 0;
}
</style>
