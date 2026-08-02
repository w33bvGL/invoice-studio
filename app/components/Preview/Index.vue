<script setup lang="ts">
import { useInvoiceStore } from '~/stores/invoice'

const store = useInvoiceStore()
const { t } = useI18n()

const tDoc = (key: string) => t(key, {}, { locale: store.data.docLang })
provide('tDoc', tDoc)

const { data: themes } = await useFetch('/api/themes')
const currentThemeCss = computed(() => {
  const theme = themes.value?.find((t: any) => t.id === store.data.theme)
  return theme?.css || ''
})
</script>

<template>
  <div class="preview-wrapper">
    <PreviewBackgroundGrid/>

    <div class="scroll-area">
      <component :is="'style'">{{ currentThemeCss }}</component>

      <div class="invoice-sheet" id="invoice-print" :class="`theme-${store.data.theme || 'default'}`">
        <PreviewHeader />
        <div class="sheet-rule"></div>
        <PreviewParties />
        <PreviewItems />
        <PreviewFooter />
        <PreviewSignature/>
      </div>
    </div>
  </div>
</template>

<style scoped>
.preview-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
  background-color: var(--bg-body);
  overflow: hidden;
  position: relative;
}

.scroll-area {
  flex: 1;
  position: relative;
  overflow-y: auto;
  padding: 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  min-height: 100%;
}

.invoice-sheet {
  background-color: #ffffff;
  width: var(--sheet-width);
  min-height: var(--sheet-height);
  padding: var(--sheet-margin);
  box-sizing: border-box;
  /* Plain block flow, both here and on paper: print engines split block boxes
     across pages reliably, while a fragmented flex container drops rows onto
     random pages and leaves blank ones in between. */
  display: block;
  /* The scroll area is a flex column, so without this the sheet is squeezed
     back to the viewport height and long invoices spill outside the paper. */
  flex-shrink: 0;
  color: #111827;
  font-size: 14px;
  line-height: 1.5;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
  position: relative;
  z-index: 1;
  text-align: left;
  /* Faint horizontal guides every A4 height hint where page breaks will fall on
     screen when the invoice spans more than one printed page. The sheet box maps
     1:1 to the paper, so a one-page invoice puts the line on its own bottom edge. */
  background-image: linear-gradient(
    to bottom,
    transparent calc(100% - 1px),
    #e5e7eb calc(100% - 1px)
  );
  background-size: 100% var(--sheet-height);
  background-repeat: repeat-y;
}

.sheet-rule {
  height: 1px;
  background-color: #e5e7eb;
  margin-bottom: 32px;
}

@media print {
  .preview-wrapper {
    display: block !important;
    height: auto !important;
    overflow: visible !important;
  }

  .scroll-area {
    display: block !important;
    height: auto !important;
    overflow: visible !important;
    padding: 0 !important;
  }

  .invoice-sheet {
    /* One A4 is the floor, never the ceiling: a short invoice still fills a full
       page, a long one flows onto as many pages as it needs. */
    width: var(--sheet-width) !important;
    max-width: none !important;
    min-height: var(--sheet-height) !important;
    height: auto !important;
    margin: 0 !important;
    box-shadow: none !important;
    background-image: none !important;
    overflow: visible !important;
  }
}
</style>