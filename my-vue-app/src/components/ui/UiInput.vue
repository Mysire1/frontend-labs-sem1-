<script setup lang="ts">
defineProps<{
  modelValue: string;
  label?: string;
  type?: string;
  error?: string;
  placeholder?: string;
}>();
const emit = defineEmits(['update:modelValue']);
</script>

<template>
  <div class="input-wrapper">
    <label v-if="label">{{ label }}</label>
    <input
      :type="type || 'text'"
      :value="modelValue"
      :placeholder="placeholder"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
      :class="{ 'error': error }"
    />
    <span v-if="error" class="error-msg">{{ error }}</span>
  </div>
</template>

<style lang="scss" scoped>
.input-wrapper {
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;

  input {
    padding: 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
    &.error { border-color: red; }
  }
  .error-msg { color: red; font-size: 12px; margin-top: 4px; }
}
</style>
