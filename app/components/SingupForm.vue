<template>
  <div class="login-container">
    <h1 class="login-title">Registrati</h1>
    <form class="login-form" @submit.prevent="handleSignup">
      <input type="text" v-model="username" placeholder="Username" required class="login-input" />
      <input type="email" v-model="email" placeholder="Email" required class="login-input" />
      <input type="password" v-model="password" placeholder="Password" required class="login-input" />
      <input type="password" v-model="confirmPassword" placeholder="Conferma Password" required class="login-input" />
      <button type="submit" class="default-btn">Registrati</button>
    </form>
    <p class="login-link">Hai già un account? <NuxtLink to="/login" class="default-link">Accedi</NuxtLink></p>
    <p v-if="error" class="error-message">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';

const username = ref('');
const email = ref('');
const password = ref('');
const confirmPassword = ref('');
const propic = "https://placehold.co/50x50"
const error = ref<string | null>(null);
const router = useRouter();

const handleSignup = async () => {
  error.value = null;
  try {
    if (!username.value || !email.value || !password.value || !confirmPassword.value) {
      throw new Error('Tutti i campi sono obbligatori.');
    }

    if (password.value !== confirmPassword.value) {
      throw new Error('Le password non corrispondono.');
    }

    const userData = {
      username: username.value,
      email: email.value,
      password: password.value,
      propic: propic
    };

    const response = await fetch('/api/singup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(userData)
    });

    if (response.ok) {
      router.push('/login');
    } else {
      const responseData = await response.json();
      throw new Error(responseData.message || 'Errore durante la registrazione');
    }
  } catch (e) {
    error.value = (e as Error).message || 'Errore sconosciuto';
  }
};
</script>
