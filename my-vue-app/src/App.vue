<script setup lang="ts">
import { ref, reactive } from 'vue'
import type { Participant, FormData } from './types'
import { useLottery } from './composables/useLottery'
import { validateName, validateEmail, validatePhoneNumber, validateDateOfBirth } from './utils/validators'

import RegistrationForm from './components/RegistrationForm.vue'
import ParticipantsTable from './components/ParticipantsTable.vue'
import SearchBar from './components/SearchBar.vue'
import Modal from './components/ui/Modal.vue'
import UiInput from './components/ui/UiInput.vue'
import UiButton from './components/ui/UiButton.vue'

const {
  participants,
  filteredParticipants,
  searchQuery,
  addParticipant,
  removeParticipant,
  updateParticipantInList,
  handleSort
} = useLottery()

const showDeleteModal = ref(false)
const showEditModal = ref(false)
const selectedParticipant = ref<Participant | null>(null)
const editForm = reactive<FormData>({ name: '', email: '', dateOfBirth: '', phoneNumber: '' })

const confirmDelete = (p: Participant) => {
  selectedParticipant.value = p
  showDeleteModal.value = true
}

const handleDelete = () => {
  if (selectedParticipant.value) {
    removeParticipant(selectedParticipant.value.id)
    showDeleteModal.value = false
  }
}

const startEdit = (p: Participant) => {
  selectedParticipant.value = p
  Object.assign(editForm, p)
  showEditModal.value = true
}

const handleUpdate = () => {
  if (!validateName(editForm.name) || !validateEmail(editForm.email) ||
    !validateDateOfBirth(editForm.dateOfBirth) || !validatePhoneNumber(editForm.phoneNumber)) {
    alert('Перевірте правильність введених даних')
    return
  }

  if (selectedParticipant.value) {
    updateParticipantInList({ ...selectedParticipant.value, ...editForm })
    showEditModal.value = false
  }
}
</script>

<template>
  <div class="app-container">
    <header><h1>Lottery Application</h1></header>

    <div class="main-layout">
      <div class="sidebar">
        <RegistrationForm :participants="participants" @add-participant="addParticipant" />
      </div>

      <div class="content">
        <div class="toolbar">
          <SearchBar @filter="q => searchQuery = q" />
        </div>
        <ParticipantsTable
          :participants="filteredParticipants"
          @delete="confirmDelete"
          @edit="startEdit"
          @sort="handleSort"
        />
      </div>
    </div>

    <Modal v-if="showDeleteModal" @close="showDeleteModal = false">
      <template #header>Confirm Deletion</template>
      <template #body>
        <p>Delete <strong>{{ selectedParticipant?.name }}</strong>?</p>
      </template>
      <template #footer>
        <UiButton variant="danger" @click="handleDelete">Yes, Delete</UiButton>
        <UiButton variant="secondary" @click="showDeleteModal = false">No</UiButton>
      </template>
    </Modal>

    <Modal v-if="showEditModal" @close="showEditModal = false">
      <template #header>Edit Participant</template>
      <template #body>
        <form @submit.prevent="handleUpdate">
          <UiInput v-model="editForm.name" label="Name" class="mb-2" />
          <UiInput v-model="editForm.dateOfBirth" label="Date" type="date" class="mb-2" />
          <UiInput v-model="editForm.email" label="Email" type="email" class="mb-2" />
          <UiInput v-model="editForm.phoneNumber" label="Phone" type="tel" class="mb-2" />
        </form>
      </template>
      <template #footer>
        <UiButton variant="primary" @click="handleUpdate">Update</UiButton>
        <UiButton variant="secondary" @click="showEditModal = false">Cancel</UiButton>
      </template>
    </Modal>
  </div>
</template>

<style lang="scss">
* { box-sizing: border-box; }
body { margin: 0; font-family: 'Segoe UI', sans-serif; background-color: #f4f7f6; }
.app-container { max-width: 1200px; margin: 0 auto; padding: 20px; }
header { text-align: center; margin-bottom: 30px; color: #2c3e50; }
.main-layout { display: grid; grid-template-columns: 350px 1fr; gap: 30px; @media (max-width: 768px) { grid-template-columns: 1fr; } }
.sidebar, .content { background: white; padding: 20px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.05); }
.mb-2 { margin-bottom: 10px; display: block; }
</style>
