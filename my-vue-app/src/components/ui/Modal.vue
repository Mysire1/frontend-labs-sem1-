<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue';
const emit = defineEmits(['close']);

const handleEsc = (e: KeyboardEvent) => {
  if (e.key === 'Escape') emit('close');
};

onMounted(() => window.addEventListener('keydown', handleEsc));
onUnmounted(() => window.removeEventListener('keydown', handleEsc));
</script>

<template>
  <div class="modal-backdrop" @click.self="emit('close')">
    <div class="modal-content">
      <header><slot name="header" /></header>
      <main><slot name="body" /></main>
      <footer><slot name="footer" /></footer>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.modal-backdrop {
  position: fixed;
  top: 0; left: 0; width: 100%; height: 100%;
  background: rgba(0,0,0,0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}
.modal-content {
  background: white;
  padding: 20px;
  border-radius: 8px;
  min-width: 300px;
  header { font-size: 1.2em; font-weight: bold; margin-bottom: 15px; }
  footer { margin-top: 20px; display: flex; justify-content: flex-end; gap: 10px; }
}
</style>
