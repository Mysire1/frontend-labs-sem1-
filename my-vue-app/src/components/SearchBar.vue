<script setup lang="ts">
import UiInput from './ui/UiInput.vue';
import { ref, watch } from 'vue';

const search = ref('');
const emit = defineEmits(['filter']);

watch(search, (val) => emit('filter', val));
</script>

<template>
  <div class="search-bar">
    <UiInput v-model="search" placeholder="Пошук за ім'ям" />
  </div>
</template>
