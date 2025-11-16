<template>
  <div class="table-section">
    <table class="participants-table" v-if="participants.length > 0">
      <thead>
      <tr>
        <th>#</th>
        <th>Name</th>
        <th>Date of Birth</th>
        <th>Email</th>
        <th>Phone number</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(participant, index) in participants" :key="participant.id">
        <td>{{ index + 1 }}</td>
        <td>{{ participant.name }}</td>
        <td>{{ formatDate(participant.dateOfBirth) }}</td>
        <td>{{ participant.email }}</td>
        <td>{{ participant.phoneNumber }}</td>
      </tr>
      </tbody>
    </table>
    <div v-else class="empty-message">
      No participants yet
    </div>
  </div>
</template>

<script setup lang="ts">
import type { Participant } from '../types'

defineProps<{
  participants: Participant[]
}>()

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}
</script>

<style scoped>
.table-section {
  margin-top: 20px;
}

.participants-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 14px;
}

.participants-table thead {
  background-color: #f9f9f9;
}

.participants-table th {
  padding: 12px;
  text-align: left;
  font-weight: 600;
  border-bottom: 2px solid #ddd;
  color: #333;
}

.participants-table td {
  padding: 12px;
  border-bottom: 1px solid #eee;
  color: #666;
}

.participants-table tbody tr:hover {
  background-color: #f9f9f9;
}

.empty-message {
  text-align: center;
  color: #999;
  padding: 20px;
}
</style>
