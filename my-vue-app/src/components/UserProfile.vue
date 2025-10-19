<script setup lang="ts">
defineProps({
  user: {
    type: Object,
    required: true
  }
});
</script>

<template>
  <div class="user-card" :class="{ 'adult': user.age > 18, 'minor': user.age <= 18 }">
    <h2>{{ user.firstName }} {{ user.lastName }}</h2>
    <p><strong>Посада:</strong> {{ user.position }}</p>
    <p v-if="user.age > 18"><strong>Вік:</strong> {{ user.age }}</p>
    <p><strong>Хобі:</strong></p>
    <ul>
      <li v-for="hobby in user.hobbies" :key="hobby">{{ hobby }}</li>
    </ul>
  </div>
</template>

<style scoped>
.user-card {
  border: 1px solid #ccc;
  border-radius: 8px;
  padding: 16px;
  width: 250px;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
  text-align: center;
}

.user-card.adult {
  background-color: #e0f7fa;
}

.user-card.minor {
  background-color: #fff9c4;
}

ul {
  list-style-type: none;
  padding: 0;
}

li {
  display: inline-block;
  background: #eee;
  border-radius: 10px;
  padding: 5px 10px;
  margin: 4px;
  font-size: 14px;
}
</style>
