<script setup lang="ts">
import { ref, computed } from 'vue';
import UserProfile from './components/UserProfile.vue';

const activeFilter = ref('all');

const users = ref([
  { id: 1, firstName: 'Тест', lastName: 'Фамілія', gender: 'female', age: 28, position: 'Frontend Developer', hobbies: ['Ігри', 'Музика'] },
  { id: 2, firstName: 'Костянтин', lastName: 'Фамілія', gender: 'male', age: 32, position: 'Backend Developer', hobbies: ['Кодування', 'Музика'] },
  { id: 3, firstName: 'Юлія', lastName: 'Фамілія', gender: 'female', age: 17, position: 'Student', hobbies: ['Танці', 'Музика'] },
  { id: 4, firstName: 'Олексій', lastName: 'Фамілія', gender: 'male', age: 45, position: 'Frontend Developer', hobbies: ['Риболовля', 'Музика'] },
  { id: 5, firstName: 'Марія', lastName: 'Фамілія', gender: 'female', age: 22, position: 'Backend Developer', hobbies: ['SMM', 'Музика'] },
  { id: 6, firstName: 'Олександр', lastName: 'Фамілія', gender: 'male', age: 29, position: 'Student', hobbies: ['Спорт', 'Музика'] },
  { id: 7, firstName: 'Марічка', lastName: 'Фамілія', gender: 'female', age: 35, position: 'Student', hobbies: ['Психологія', 'Музика'] },
  { id: 8, firstName: 'Сергій', lastName: 'Фамілія', gender: 'male', age: 16, position: 'Student', hobbies: ['Скейтбординг', 'Музика'] },
  { id: 9, firstName: 'Катерина', lastName: 'Фамілія', gender: 'female', age: 40, position: 'Backend Developer', hobbies: ['Кулінарія', 'Музика'] },
  { id: 10, firstName: 'Евгеній', lastName: 'Фамілія', gender: 'male', age: 25, position: 'QA', hobbies: ['Тестування', 'Музика'] }
]);

function setFilter(filter: 'all' | 'male' | 'female') {
  activeFilter.value = filter;
}

const filteredUsers = computed(() => {
  if (activeFilter.value === 'all') {
    return users.value;
  }
  return users.value.filter(user => user.gender === activeFilter.value);
});
</script>

<template>
  <div class="container">
    <h1>Список користувачів</h1>
    <div class="toolbar">
      <button @click="setFilter('all')" :class="{ active: activeFilter === 'all' }">Всі</button>
      <button @click="setFilter('male')" :class="{ active: activeFilter === 'male' }">Чоловіки</button>
      <button @click="setFilter('female')" :class="{ active: activeFilter === 'female' }">Жінки</button>
    </div>

    <div v-if="filteredUsers.length > 0" class="user-list">
      <UserProfile v-for="user in filteredUsers" :key="user.id" :user="user" />
    </div>

    <div v-else class="empty-list-message">
      <p>Список юзерів пустий</p>
    </div>
  </div>
</template>

<style scoped>
.container {
  font-family: Avenir, Helvetica, Arial, sans-serif;
  text-align: center;
  color: #2c3e50;
  margin-top: 20px;
}

.toolbar {
  margin-bottom: 20px;
}

.toolbar button {
  padding: 10px 20px;
  margin: 0 10px;
  border: 1px solid #42b983;
  background: #fff;
  cursor: pointer;
  border-radius: 5px;
  font-size: 16px;
}

.toolbar button.active {
  background-color: #42b983;
  color: white;
}

.user-list {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 16px;
}

.empty-list-message {
  margin-top: 40px;
  font-size: 18px;
  color: #888;
}
</style>
