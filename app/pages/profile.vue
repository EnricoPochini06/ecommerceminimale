<template>
  <div class="profile-container p-6 max-w-md mx-auto">
    <h1 class="profile-title">Il tuo profilo</h1>

    <div v-if="user" class="profile-info">
      <!-- Avatar -->
      <div class="profile-avatar">
        <img
          :src="user.propic || '/default-avatar.png'"
          alt="Avatar"
          class="profile-avatar-img"
        />
      </div>

      <!-- Username -->
      <p class="profile-username">{{ user.username }}</p>

      <!-- Email -->
      <p class="profile-email">{{ user.email }}</p>
      <button class="logout-btn" @click="logout">Logout</button>
    </div>

    <p v-else class="profile-loading">Caricamento dati utente...</p>

    <p v-if="error" class="profile-error">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';

interface User {
  id: number;
  username: string;
  email: string;
  propic: string;
}

const user = ref<User | null>(null);
const error = ref<string | null>(null);

onMounted(async () => {
  const token = localStorage.getItem('token');
  if (!token) {
    error.value = 'Devi essere loggato per vedere il profilo.';
    return;
  }

  try {
    const response = await fetch('/api/user', {
      headers: {
        'Authorization': `Bearer ${token}`,
      }
    });

    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.statusMessage || 'Errore durante il fetch dell\'utente');
    }

    const data = await response.json();
    user.value = data;
  } catch (err: any) {
    console.error('Errore fetching user:', err);
    error.value = err.message || 'Errore sconosciuto';
  }
});

function logout() {
    localStorage.removeItem('token');
    user.value = null;
    error.value = null;
    window.location.href = '/login';
}
</script>