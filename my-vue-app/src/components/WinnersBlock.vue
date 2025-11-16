<template>
  <div class="winners-section">
    <div class="winners-list">
      <div
        v-for="(winner, index) in winners"
        :key="winner.winnerId"
        class="badge"
      >
        <span>{{ winner.name }}</span>
        <button
          @click="removeWinner(index)"
          class="badge-close"
          type="button"
        >
        </button>
      </div>
    </div>
    <span class="winners-label">Winners</span>
    <button
      @click="selectRandomWinner"
      :disabled="winners.length >= 3 || participants.length === 0"
      class="btn btn-primary"
    >
      New winner
    </button>
  </div>
</template>

<script setup lang="ts">
import type { Winner, Participant } from '../types'

interface Props {
  winners: Winner[]
  participants: Participant[]
}

const props = defineProps<Props>()
const emit = defineEmits<{
  'remove-winner': [index: number]
  'add-winner': [winner: Participant]
}>()

const removeWinner = (index: number): void => {
  emit('remove-winner', index)
}

const selectRandomWinner = (): void => {
  if (props.winners.length >= 3 || props.participants.length === 0) {
    return
  }

  const randomIndex = Math.floor(Math.random() * props.participants.length)
  const participant = props.participants[randomIndex]

  emit('add-winner', participant)
}
</script>

<style scoped>
.winners-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-bottom: 15px;
  margin-bottom: 20px;
  border-bottom: 1px solid #ddd;
  gap: 15px;
  flex-wrap: wrap;
}

.winners-list {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  flex: 1;
}

.badge {
  background-color: #17a2b8;
  color: white;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.badge-close {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 18px;
  padding: 0;
  line-height: 1;
}

.winners-label {
  color: #999;
  font-size: 14px;
  white-space: nowrap;
}

.btn {
  padding: 8px 16px;
  border: none;
  border-radius: 4px;
  font-size: 14px;
  cursor: pointer;
  transition: background-color 0.3s;
  font-weight: 500;
}

.btn-primary {
  background-color: #17a2b8;
  color: white;
}

.btn-primary:hover:not(:disabled) {
  background-color: #138496;
}

.btn-primary:disabled {
  background-color: #ccc;
  cursor: not-allowed;
}
</style>
