<template>
  <div>
    <div class="flex justify-between items-center mb-6">
      <h1 class="text-3xl font-bold">Tickets</h1>
      <router-link 
        v-if="authStore.isCustomer"
        to="/tickets/create" 
        class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
      >
        Create Ticket
      </router-link>
    </div>
    
    <div v-if="loading" class="text-center py-8">
      <p class="text-gray-600">Loading tickets...</p>
    </div>
    
    <div v-else-if="tickets.length === 0" class="text-center py-8">
      <p class="text-gray-600">No tickets found</p>
    </div>
    
    <div v-else class="grid gap-4">
      <div 
        v-for="ticket in tickets" 
        :key="ticket.id"
        class="bg-white p-6 rounded-lg shadow hover:shadow-md transition cursor-pointer"
        @click="router.push(`/tickets/${ticket.id}`)"
      >
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-xl font-semibold">{{ ticket.subject }}</h3>
          <span 
            class="px-3 py-1 rounded text-sm font-medium"
            :class="getStatusClass(ticket.status)"
          >
            {{ ticket.status }}
          </span>
        </div>
        
        <p class="text-gray-600 mb-3 line-clamp-2">{{ ticket.description }}</p>
        
        <div class="flex flex-wrap gap-2 items-center text-sm text-gray-500">
          <span class="px-2 py-1 bg-gray-100 rounded">{{ ticket.category }}</span>
          <span 
            class="px-2 py-1 rounded"
            :class="getPriorityClass(ticket.priority)"
          >
            {{ ticket.priority }}
          </span>
          <span v-if="authStore.isAdmin" class="ml-auto">
            By: {{ ticket.user.name }}
          </span>
          <span class="ml-auto">
            {{ formatDate(ticket.created_at) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import api from '../axios'

const router = useRouter()
const authStore = useAuthStore()

const tickets = ref([])
const loading = ref(false)

const fetchTickets = async () => {
  loading.value = true
  try {
    const response = await api.get('/tickets')
    tickets.value = response.data
  } catch (error) {
    console.error('Error fetching tickets:', error)
  } finally {
    loading.value = false
  }
}

const getStatusClass = (status) => {
  const classes = {
    'Open': 'bg-blue-100 text-blue-800',
    'In Progress': 'bg-yellow-100 text-yellow-800',
    'Resolved': 'bg-green-100 text-green-800',
    'Closed': 'bg-gray-100 text-gray-800'
  }
  return classes[status] || 'bg-gray-100 text-gray-800'
}

const getPriorityClass = (priority) => {
  const classes = {
    'Low': 'bg-green-100 text-green-800',
    'Medium': 'bg-yellow-100 text-yellow-800',
    'High': 'bg-orange-100 text-orange-800',
    'Urgent': 'bg-red-100 text-red-800'
  }
  return classes[priority] || 'bg-gray-100 text-gray-800'
}

const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  })
}

onMounted(() => {
  fetchTickets()
})
</script>