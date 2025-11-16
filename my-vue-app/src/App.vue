<template>
  <div class="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
    <div class="max-w-6xl mx-auto px-4">
      <h1 class="text-4xl font-bold text-center mb-12 text-blue-900">
        Vue Lottery App
      </h1>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div class="lg:col-span-1">
          <WinnersBlock
            :winners="winners"
            @remove-winner="removeWinner"
          />
        </div>

        <div class="lg:col-span-2">
          <div class="space-y-6">
            <RegistrationForm
              :participants="participants"
              :winners-count="winners.length"
              @add-participant="addParticipant"
              @add-winner="addWinner"
            />
            <ParticipantsTable :participants="participants" />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import WinnersBlock from './components/WinnersBlock.vue';
import RegistrationForm from './components/RegistrationForm.vue';
import ParticipantsTable from './components/ParticipantsTable.vue';
import type { Participant, Winner } from './types';

const participants = ref<Participant[]>([]);
const winners = ref<Winner[]>([]);

const addParticipant = (participant: Participant): void => {
  participants.value.push(participant);
};

const addWinner = (participant: Participant): void => {
  if (winners.value.length < 3) {
    const winner: Winner = {
      ...participant,
      winnerId: Date.now().toString(),
    };
    winners.value.push(winner);
  }
};

const removeWinner = (index: number): void => {
  winners.value.splice(index, 1);
};
</script>

<style>
</style>
