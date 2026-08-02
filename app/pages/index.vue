<template>
  <div class="studio-workspace">
    <aside class="studio-sidebar side-left">
      <FormLeft />
    </aside>

    <main class="studio-canvas">
      <Preview />
    </main>

    <aside class="studio-sidebar side-right">
      <FormRight />
    </aside>
    <JsonPanel />
  </div>
</template>

<style scoped>
.studio-workspace {
  flex: 1;
  display: grid;
  grid-template-columns: 420px 1fr 420px;
  height: 100vh;
  overflow: hidden;
}

.studio-sidebar {
  overflow-y: auto;
  background-color: var(--bg-elevated);
  border-color: var(--border-color);
}

.side-left { border-right: 1px solid var(--border-color); }
.side-right { border-left: 1px solid var(--border-color); }

.studio-canvas {
  background-color: var(--bg-body);
  display: flex;
  overflow: hidden;
  flex-direction: column;
}

@media print {
  .studio-workspace {
    display: block !important;
    height: auto !important;
    overflow: visible !important;
  }
  .studio-sidebar {
    display: none !important;
  }
  .studio-canvas {
    display: block !important;
    overflow: visible !important;
    height: auto !important;
  }
}
</style>