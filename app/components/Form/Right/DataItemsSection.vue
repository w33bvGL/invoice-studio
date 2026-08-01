<script setup lang="ts">
import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useInvoiceStore } from '~/stores/invoice'
import { formatCurrency as formatCurrencyUtil } from '~/utils/formatCurrency'
import { calculateTotal } from '~/utils/calculateTotal'

const store = useInvoiceStore()
const { data } = storeToRefs(store)

const total = computed(() => calculateTotal(data.value.items))

const formatCurrency = (v: number) => formatCurrencyUtil(v, data.value.currency || 'USD')

function addItem() {
  data.value.items.push({ id: Date.now(), description: '', qty: 1, rate: 0 })
}

function removeItem(index: number) {
  if (data.value.items.length > 1) {
    data.value.items.splice(index, 1)
  }
}
</script>

<template>
  <UiCard :title="$t('right.data.items.title')" icon="heroicons:bolt">
    <div class="items-list">
      <FormRightItemCard
          v-for="(item, index) in data.items"
          :key="item.id"
          :item="item"
          :index="index"
          :currency="data.currency"
          :show-remove="data.items.length > 1"
          @remove="removeItem(index)"
      />
    </div>

    <UiButton variant="secondary" class="w-full" @click="addItem">
      <Icon name="heroicons:plus" class="btn-add-icon" />
      {{ $t('right.data.items.addRow') }}
    </UiButton>

    <div class="total-row">
      <span class="total-label">{{ $t('right.data.items.totalDue') }}</span>
      <span class="total-value font-mono">{{ formatCurrency(total) }}</span>
    </div>
  </UiCard>
</template>

<style scoped>
.items-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.btn-add-icon {
  width: 14px;
  height: 14px;
  margin-right: 4px;
}

.total-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  border-top: 1px solid var(--border-color);
  padding-top: var(--space-md);
  margin-top: var(--space-xxs);
}

.total-label {
  font-weight: var(--weight-semibold);
  font-size: var(--font-body);
}

.total-value {
  font-weight: var(--weight-bold);
  color: var(--color-heading);
}

.w-full {
  width: 100%;
}
</style>