<template>
  <div class="grid">
    <div v-for="i in 6" :key="i" class="card" style="overflow:hidden;">
      <div style="height: 160px; width: 100%; background: #e5e7eb; opacity:.5;"></div>
      <div style="padding: var(--space-4);">
        <div class="skl-line" style="width: 60%;"></div>
        <div class="skl-line" style="width: 40%;"></div>
        <div class="skl-line" style="width: 80%;"></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.skl-line {
  height: 12px;
  border-radius: 6px;
  background: linear-gradient(90deg, #e5e7eb, #f3f4f6, #e5e7eb);
  background-size: 200% 100%;
  animation: shimmer 1.4s infinite;
  margin-top: 10px;
}
@keyframes shimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
