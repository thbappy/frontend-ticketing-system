<template>
  <nav class="bg-white shadow-md">
    <div class="container mx-auto px-4">
      <div class="flex justify-between items-center py-4">
        <div class="flex items-center space-x-8">
          <router-link to="/tickets" class="text-xl font-bold text-blue-600">
            Ticket System
          </router-link>
          <router-link 
            to="/tickets" 
            class="text-gray-700 hover:text-blue-600 transition"
          >
            Tickets
          </router-link>
        </div>
        
        <div class="flex items-center space-x-4">
          <span class="text-sm text-gray-600">
            {{ authStore.user?.name }} 
            <span class="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">
              {{ authStore.user?.role }}
            </span>
          </span>
          <button 
            @click="handleLogout" 
            class="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const router = useRouter()
const authStore = useAuthStore()

const handleLogout = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>