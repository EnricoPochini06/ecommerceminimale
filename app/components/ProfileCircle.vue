<template>
  <div class="circle-shell">
    <button
      type="button"
      class="circle-toggle-btn"
      aria-label="Vai al carrello"
      @click="goToProfile"
    >
    <img
      v-if="user !== null"
      :src="user.propic || '/default-avatar.png'"
      alt="Avatar"
      class="profile-avatar-img rounded-md"
    />
    <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" class="w-6 h-6 stroke-2">
        <circle cx="12" cy="8" r="4" stroke-width="2" />
        <path d="M4 20c0-4 8-4 8-4s8 0 8 4" stroke-linecap="round" stroke-width="2" />
    </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

const goToProfile = () => {
  router.push('/profile');
};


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

    const refreshedToken = response.headers.get('x-refreshed-token');
    if (refreshedToken) {
      localStorage.setItem('token', refreshedToken);
    }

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

</script>