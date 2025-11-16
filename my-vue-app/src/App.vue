<template>
  <div class="app-container">
    <div class="card">
      <WinnersBlock
        :winners="winners"
        :participants="participants"
        @remove-winner="removeWinner"
        @add-winner="addWinner"
      />
      <RegistrationForm
        @add-participant="addParticipant"
      />
      <ParticipantsTable :participants="participants" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import WinnersBlock from './components/WinnersBlock.vue'
import RegistrationForm from './components/RegistrationForm.vue'
import ParticipantsTable from './components/ParticipantsTable.vue'
import type { Participant, Winner } from './types'

const participants = ref<Participant[]>([])
const winners = ref<Winner[]>([])

const addParticipant = (participant: Participant): void => {
  participants.value.push(participant)
}

const addWinner = (participant: Participant): void => {
  if (winners.value.length < 3) {
    const winner: Winner = {
      ...participant,
      winnerId: Date.now().toString(),
    }
    winners.value.push(winner)
  }
}

const removeWinner = (index: number): void => {
  winners.value.splice(index, 1)
}
</script>

<style scoped>
.app-container {
  width: 100%;
  height: 100vh;
  margin: 0;
  padding: 0;
  background-color: #f5f5f5;
  overflow-y: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.card {
  background: white;
  border-radius: 4px;
  box-shadow: 0 0.125rem 0.25rem rgba(0, 0, 0, 0.075);
  padding: 20px;
  width: 90%;
  max-width: 900px;
  margin: auto;
}
</style>
