<script setup lang="ts">
import { ref, reactive } from 'vue'
import UiInput from './ui/UiInput.vue'
import UiButton from './ui/UiButton.vue'
import type { FormData, FormErrors, Participant } from '@/types'
import {
  validateEmail,
  validatePhoneNumber,
  validateName,
  validateDateOfBirth,
} from '@/utils/validators'

const props = defineProps<{
  participants: Participant[]
}>()

const emit = defineEmits<{
  (e: 'add-participant', data: Participant): void
}>()

const formData = reactive<FormData>({
  name: '',
  dateOfBirth: '',
  email: '',
  phoneNumber: '',
})

const errors = reactive<FormErrors>({})

const validateField = (field: keyof FormData): void => {
  let errorMessage = ''

  switch (field) {
    case 'name':
      if (!validateName(formData.name)) errorMessage = 'This value is required.'
      break
    case 'dateOfBirth':
      if (!validateDateOfBirth(formData.dateOfBirth)) errorMessage = 'Invalid date or future date.'
      break
    case 'email':
      if (!formData.email) {
        errorMessage = 'This value is required.'
      } else if (!validateEmail(formData.email)) {
        errorMessage = 'Invalid email format.'
      } else if (props.participants.some(p => p.email === formData.email)) {
        errorMessage = 'This email is already registered.'
      }
      break
    case 'phoneNumber':
      if (!formData.phoneNumber) {
        errorMessage = 'This value is required.'
      } else if (!validatePhoneNumber(formData.phoneNumber)) {
        errorMessage = 'Invalid phone format.'
      }
      break
  }

  if (errorMessage) {
    errors[field] = errorMessage
  } else {
    delete errors[field]
  }
}

const validateForm = (): boolean => {
  validateField('name')
  validateField('dateOfBirth')
  validateField('email')
  validateField('phoneNumber')

  return Object.keys(errors).length === 0
}

const submitForm = (): void => {
  if (!validateForm()) return

  const participant: Participant = {
    id: Date.now().toString(),
    ...formData,
  }

  emit('add-participant', participant)
  resetForm()
}

const resetForm = (): void => {
  formData.name = ''
  formData.dateOfBirth = ''
  formData.email = ''
  formData.phoneNumber = ''
  Object.keys(errors).forEach(key => delete errors[key as keyof FormErrors])
}
</script>

<template>
  <div class="form-section" @keyup.enter="submitForm">
    <h3 class="section-title">REGISTER FORM</h3>
    <p class="section-subtitle">Please fill in all the fields.</p>

    <div class="form-group">
      <UiInput
        v-model="formData.name"
        label="Name"
        placeholder="Enter user name"
        :error="errors.name"
        @blur="validateField('name')"
      />
    </div>

    <div class="form-group">
      <UiInput
        v-model="formData.dateOfBirth"
        label="Date of Birth"
        type="date"
        :error="errors.dateOfBirth"
        @blur="validateField('dateOfBirth')"
      />
    </div>

    <div class="form-group">
      <UiInput
        v-model="formData.email"
        label="Email"
        type="email"
        placeholder="Enter email"
        :error="errors.email"
        @blur="validateField('email')"
      />
    </div>

    <div class="form-group">
      <UiInput
        v-model="formData.phoneNumber"
        label="Phone number"
        type="tel"
        placeholder="Enter Phone number"
        :error="errors.phoneNumber"
        @blur="validateField('phoneNumber')"
      />
    </div>

    <div class="button-group">
      <UiButton variant="primary" @click="submitForm">
        Save
      </UiButton>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.form-section { margin-bottom: 30px; }
.section-title { font-size: 16px; font-weight: 600; margin-bottom: 5px; color: #333; }
.section-subtitle { font-size: 12px; color: #999; margin-bottom: 15px; }
.button-group { display: flex; justify-content: flex-end; margin-top: 20px; }
</style>
