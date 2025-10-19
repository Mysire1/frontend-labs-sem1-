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
  <div class="user-card" :class="{ 'adult': userData.age > 18, 'minor': userData.age <= 18 }">
    <h2>{{ userData.firstName }} {{ userData.lastName }}</h2>
    <p><strong>Посада:</strong> {{ userData.position }}</p>
    <p v-if="userData.age > 18"><strong>Вік:</strong> {{ userData.age }}</p>
    <p><strong>Вік:</strong> {{ userData.age }}</p>
    <p><strong>Хобі:</strong></p>
    <ul>
      <li v-for="hobby in userData.hobbies" :key="hobby">{{ hobby }}</li>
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

.user-card.adult {
  background-color: #e0f7fa;
}

.user-card.minor {
  background-color: #fff9c4;
}

</style>
