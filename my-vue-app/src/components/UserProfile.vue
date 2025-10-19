<script setup lang="ts">
import { ref } from 'vue';

const userData = ref({
  firstName: 'Костянтин',
  lastName: 'Сможевських',
  gender: 'male',
  age: 19,
  position: 'Backend Developer',
  hobbies: ['Програмування', 'Подорожі', 'Спорт']
});
</script>

<template>
  <div class="user-card">
    <h2>{{ userData.firstName }} {{ userData.lastName }}</h2>
    <p><strong>Посада:</strong> {{ userData.position }}</p>
    <p><strong>Стать:</strong> {{ userData.gender }}</p>
    <p><strong>Вік:</strong> {{ userData.age }}</p>
    <p><strong>Хобі:</strong></p>
    <ul>
    </ul>
  </div>
</template>

<style scoped>
.user-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  margin: 16px;
  max-width: 300px;
  text-align: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}
</style>
