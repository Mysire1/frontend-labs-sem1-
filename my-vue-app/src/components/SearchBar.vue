<script setup lang="ts">
import { ref, watch } from 'vue'
import UiInput from './ui/UiInput.vue'

const searchQuery = ref('')
const emit = defineEmits<{
  (e: 'filter', query: string): void
}>()

watch(searchQuery, (newVal) => {
  emit('filter', newVal)
})
</script>

<template>
  <div class="search-bar">
    <UiInput
      v-model="searchQuery"
      placeholder="Search by name"
    />
  </div>
</template>

<style scoped>
.search-bar { margin-bottom: 20px; }
</style>
