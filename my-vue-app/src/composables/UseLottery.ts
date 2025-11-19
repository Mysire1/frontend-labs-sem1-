import { ref, computed, onMounted, watch } from 'vue'
import type { Participant } from '@/types'

export function useLottery() {
  const participants = ref<Participant[]>([])
  const searchQuery = ref('')
  const sortField = ref<keyof Participant | null>(null)
  const sortAsc = ref(true)

  onMounted(() => {
    const saved = localStorage.getItem('lottery-participants')
    if (saved) {
      try {
        participants.value = JSON.parse(saved)
      } catch (e) {
        console.error('Error reading LocalStorage', e)
      }
    }
  })

  watch(participants, (newVal) => {
    localStorage.setItem('lottery-participants', JSON.stringify(newVal))
  }, { deep: true })

  const addParticipant = (p: Participant) => {
    participants.value.push(p)
  }

  const removeParticipant = (id: string) => {
    participants.value = participants.value.filter(p => p.id !== id)
  }

  const updateParticipantInList = (updated: Participant) => {
    const index = participants.value.findIndex(p => p.id === updated.id)
    if (index !== -1) {
      participants.value[index] = updated
    }
  }

  const handleSort = (field: keyof Participant) => {
    if (sortField.value === field) {
      sortAsc.value = !sortAsc.value
    } else {
      sortField.value = field
      sortAsc.value = true
    }
  }

  const filteredParticipants = computed(() => {
    let result = participants.value.filter(p =>
      p.name.toLowerCase().includes(searchQuery.value.toLowerCase())
    )

    if (sortField.value) {
      result.sort((a, b) => {
        const valA = String(a[sortField.value!]).toLowerCase()
        const valB = String(b[sortField.value!]).toLowerCase()

        if (valA < valB) return sortAsc.value ? -1 : 1
        if (valA > valB) return sortAsc.value ? 1 : -1
        return 0
      })
    }

    return result
  })

  return {
    participants,
    searchQuery,
    filteredParticipants,
    addParticipant,
    removeParticipant,
    updateParticipantInList,
    handleSort
  }
}
