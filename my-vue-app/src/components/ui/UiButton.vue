<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'danger' | 'secondary';
  type?: 'button' | 'submit';
  disabled?: boolean;
}
withDefaults(defineProps<Props>(), {
  variant: 'primary',
  type: 'button',
  disabled: false
});
</script>

<template>
  <button :class="['btn', `btn--${variant}`]" :type="type" :disabled="disabled">
    <slot />
  </button>
</template>

<style lang="scss" scoped>
.btn {
  padding: 8px 16px;
  border-radius: 4px;
  border: none;
  cursor: pointer;
  color: white;
  font-weight: bold;
  transition: 0.2s;

  &--primary { background-color: #42b983; }
  &--danger { background-color: #e74c3c; }
  &--secondary { background-color: #7f8c8d; }

  &:disabled { opacity: 0.6; cursor: not-allowed; }
  &:hover:not(:disabled) { opacity: 0.9; }
}
</style>
