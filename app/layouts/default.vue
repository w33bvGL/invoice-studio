
<template>
  <div class="layout-container">
    <Toolbar />

    <div class="layout-content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
  .layout-container {
    display: flex;
    flex-direction: column;
    height: 100vh;
    overflow: hidden;
    background-color: var(--bg-body);
  }

  .layout-content {
    flex: 1;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  /* The app shell is locked to the viewport on screen; on paper it has to grow
     with the invoice, otherwise everything past the first page gets clipped. */
  @media print {
    .layout-container,
    .layout-content {
      display: block !important;
      height: auto !important;
      overflow: visible !important;
    }
  }
</style>