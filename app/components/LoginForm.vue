<template>
  <div class="login-container ">
    <h1 class="login-title">Accedi</h1>
    <form class="login-form" @submit.prevent="handleLogin">
      <input
        type="email"
        v-model="email"
        placeholder="Email"
        required
        class="login-input"
      />
      <input
        type="password"
        v-model="password"
        placeholder="Password"
        required
        class="login-input"
      />
      <button type="submit" class="default-btn">Accedi</button>
    </form>
    <p class="login-link">
      Non hai un account?
      <NuxtLink to="/singup" class="default-link">Registrati</NuxtLink>
    </p>
    <p v-if="error" class="error-message">{{ error }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';

const email = ref('');
const password = ref('');
const error = ref<string | null>(null);

const handleLogin = async () => {
  error.value = null;
  try {
    if (!email.value || !password.value) {
      throw new Error('Tutti i campi sono obbligatori.');
    }

    const loginResponse = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email.value, password: password.value })
    });

    if (loginResponse.ok) {
      const data = await loginResponse.json();
      localStorage.setItem('token', data.token);

      const userResponse = await fetch('/api/user', {
        headers: {
          'Authorization': `Bearer ${data.token}`
        }
      });
      const user = await userResponse.json();
      console.log('User:', user);
      window.location.href = '/profile';
    }
  } catch (e) {
    error.value = (e as Error).message || 'Errore sconosciuto';
  }
};
</script>