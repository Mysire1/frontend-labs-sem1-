<script setup lang="ts">
import type { Participant } from '@/types'
import UiButton from './ui/UiButton.vue'

defineProps<{
  participants: Participant[]
}>()

const emit = defineEmits<{
  (e: 'delete', p: Participant): void
  (e: 'edit', p: Participant): void
  (e: 'sort', field: keyof Participant): void
}>()

const formatDate = (dateString: string): string => {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-GB', {
    day: '2-digit', month: '2-digit', year: 'numeric',
  })
}
</script>

<template>
  <div class="table-section">
    <table class="participants-table" v-if="participants.length > 0">
      <thead>
      <tr>
        <th>#</th>
        <th @click="emit('sort', 'name')" class="sortable">
          Name <span class="icon">↕</span>
        </th>
        <th @click="emit('sort', 'dateOfBirth')" class="sortable">
          Date of Birth <span class="icon">↕</span>
        </th>
        <th>Email</th>
        <th>Phone number</th>
        <th class="text-right">Actions</th>
      </tr>
      </thead>
      <tbody>
      <tr v-for="(participant, index) in participants" :key="participant.id">
        <td>{{ index + 1 }}</td>
        <td>{{ participant.name }}</td>
        <td>{{ formatDate(participant.dateOfBirth) }}</td>
        <td>{{ participant.email }}</td>
        <td>{{ participant.phoneNumber }}</td>
        <td class="actions">
          <UiButton variant="secondary" @click="emit('edit', participant)">Edit</UiButton>
          <UiButton variant="danger" @click="emit('delete', participant)">Delete</UiButton>
        </td>
      </tr>
      </tbody>
    </table>
    <div v-else class="empty-message">
      No participants yet
    </div>
  </div>
</template>

<style lang="scss" scoped>
.table-section { margin-top: 20px; overflow-x: auto; }
.participants-table {
  width: 100%; border-collapse: collapse; font-size: 14px;
  thead { background-color: #f9f9f9; }
  th {
    padding: 12px; text-align: left; font-weight: 600; border-bottom: 2px solid #ddd; color: #333;
    &.sortable { cursor: pointer; user-select: none; &:hover { background-color: #eee; } }
    .icon { font-size: 0.8em; opacity: 0.5; margin-left: 5px; }
  }
  td { padding: 12px; border-bottom: 1px solid #eee; color: #666; }
  tbody tr:hover { background-color: #f9f9f9; }
  .text-right { text-align: right; }
  .actions { display: flex; gap: 8px; justify-content: flex-end; }
}
.empty-message { text-align: center; color: #999; padding: 20px; }
</style>
