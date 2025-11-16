<template>
  <div class="form-section">
    <h3 class="section-title">REGISTER FORM</h3>
    <p class="section-subtitle">Please fill in all the fields.</p>

    <div v-if="hasErrors" class="error-message">
      Please fill in all the fields.
    </div>

    <form @submit.prevent="submitForm">
      <div class="form-group">
        <label for="name" class="form-label">Name</label>
        <input
          id="name"
          v-model="formData.name"
          type="text"
          placeholder="Enter user name"
          class="form-input"
          :class="{ 'is-invalid': errors.name }"
          @blur="validateField('name')"
        />
        <div v-if="errors.name" class="invalid-feedback">
          {{ errors.name }}
        </div>
      </div>

      <div class="form-group">
        <label for="dob" class="form-label">Date of Birth</label>
        <input
          id="dob"
          v-model="formData.dateOfBirth"
          type="date"
          class="form-input"
          :class="{ 'is-invalid': errors.dateOfBirth }"
          @blur="validateField('dateOfBirth')"
        />
        <div v-if="errors.dateOfBirth" class="invalid-feedback">
          {{ errors.dateOfBirth }}
        </div>
      </div>

      <div class="form-group">
        <label for="email" class="form-label">Email</label>
        <input
          id="email"
          v-model="formData.email"
          type="email"
          placeholder="Enter email"
          class="form-input"
          :class="{ 'is-invalid': errors.email }"
          @blur="validateField('email')"
        />
        <div v-if="errors.email" class="invalid-feedback">
          {{ errors.email }}
        </div>
      </div>

      <div class="form-group">
        <label for="phone" class="form-label">Phone number</label>
        <input
          id="phone"
          v-model="formData.phoneNumber"
          type="tel"
          placeholder="Enter Phone number"
          class="form-input"
          :class="{ 'is-invalid': errors.phoneNumber }"
          @blur="validateField('phoneNumber')"
        />
        <div v-if="errors.phoneNumber" class="invalid-feedback">
          {{ errors.phoneNumber }}
        </div>
      </div>

      <div class="button-group">
        <button type="submit" class="btn btn-primary">
          Save
        </button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { FormData, FormErrors, Participant } from '../types'
import {
  validateEmail,
  validatePhoneNumber,
  validateName,
  validateDateOfBirth,
} from '../utils/validators'

const emit = defineEmits<{
  'add-participant': [data: Participant]
}>()

const formData = ref<FormData>({
  name: '',
  dateOfBirth: '',
  email: '',
  phoneNumber: '',
})

const errors = ref<FormErrors>({})
const hasErrors = ref(false)

const validateField = (field: keyof FormData): void => {
  let isValid = true
  let errorMessage = ''

  switch (field) {
    case 'name':
      if (!validateName(formData.value.name)) {
        isValid = false
        errorMessage = 'This value is required.'
      }
      break
    case 'dateOfBirth':
      if (!validateDateOfBirth(formData.value.dateOfBirth)) {
        isValid = false
        errorMessage = 'Date of birth cannot be in the future.'
      }
      break
    case 'email':
      if (!formData.value.email) {
        isValid = false
        errorMessage = 'This value is required.'
      } else if (!validateEmail(formData.value.email)) {
        isValid = false
        errorMessage = 'Invalid email format.'
      }
      break
    case 'phoneNumber':
      if (!formData.value.phoneNumber) {
        isValid = false
        errorMessage = 'This value is required.'
      } else if (!validatePhoneNumber(formData.value.phoneNumber)) {
        isValid = false
        errorMessage = 'Invalid phone format.'
      }
      break
  }

  if (isValid) {
    errors.value[field] = undefined
  } else {
    errors.value[field] = errorMessage
  }
}

const validateForm = (): boolean => {
  errors.value = {}

  if (!validateName(formData.value.name)) {
    errors.value.name = 'This value is required.'
  }

  if (!validateDateOfBirth(formData.value.dateOfBirth)) {
    errors.value.dateOfBirth = 'Date of birth cannot be in the future.'
  }

  if (!formData.value.email) {
    errors.value.email = 'This value is required.'
  } else if (!validateEmail(formData.value.email)) {
    errors.value.email = 'Invalid email format.'
  }

  if (!formData.value.phoneNumber) {
    errors.value.phoneNumber = 'This value is required.'
  } else if (!validatePhoneNumber(formData.value.phoneNumber)) {
    errors.value.phoneNumber = 'Invalid phone format.'
  }

  hasErrors.value = Object.keys(errors.value).length > 0
  return !hasErrors.value
}

const submitForm = (): void => {
  if (!validateForm()) {
    return
  }

  const participant: Participant = {
    id: Date.now().toString(),
    ...formData.value,
  }

  emit('add-participant', participant)
  resetForm()
}

const resetForm = (): void => {
  formData.value = {
    name: '',
    dateOfBirth: '',
    email: '',
    phoneNumber: '',
  }
  errors.value = {}
  hasErrors.value = false
}
</script>

<style scoped>
.form-section {
  margin-bottom: 30px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  margin-bottom: 5px;
  color: #333;
}

.section-subtitle {
  font-size: 12px;
  color: #999;
  margin-bottom: 15px;
}

.error-message {
  color: #dc3545;
  font-size: 12px;
  margin-bottom: 15px;
}

.form-group {
  margin-bottom: 15px;
}

.form-label {
  display: block;
  font-weight: 500;
  margin-bottom: 5px;
  font-size: 14px;
  color: #333;
}

.form-input {
  width: 100%;
  padding: 8px 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
  font-family: inherit;
  transition: border-color 0.3s, box-shadow 0.3s;
}

.form-input:focus {
  outline: none;
  border-color: #17a2b8;
  box-shadow: 0 0 0 0.2rem rgba(23, 162, 184, 0.25);
}

.form-input.is-invalid {
  border-color: #dc3545;
}

.form-input.is-invalid:focus {
  border-color: #dc3545;
  box-shadow: 0 0 0 0.2rem rgba(220, 53, 69, 0.25);
}

.invalid-feedback {
  color: #dc3545;
  font-size: 12px;
  margin-top: 3px;
  display: block;
}

.button-group {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
  margin-top: 20px;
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
