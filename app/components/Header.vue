<template>
  <header class="header">
    <div class="header-inner">
      
      <NuxtLink to="/" class="header-title">Header</NuxtLink>

      <!-- Menu desktop -->
      <nav class="hidden md:block">
        <ul class="header-nav">
          <li><NuxtLink to="/" class="header-nav-item">Home</NuxtLink></li>
          <li><NuxtLink to="/featured" class="header-nav-item">In evidenza</NuxtLink></li>
          <li><NuxtLink to="/products" class="header-nav-item">Prodotti</NuxtLink></li>
          <li><NuxtLink to="/fornitori" class="header-nav-item">Fornitori</NuxtLink></li>

          <li v-if="!isLoggedIn">
            <NuxtLink to="/login" class="header-nav-item">Accedi</NuxtLink>
          </li>
          <li v-if="!isLoggedIn">
            <NuxtLink to="/singup" class="header-nav-item">Registrati</NuxtLink>
          </li>

          <li v-if="isLoggedIn">
            <NuxtLink to="/profile" class="header-nav-item">Profilo</NuxtLink>
            <NuxtLink to="/cart" class="header-nav-item">Carrello</NuxtLink>
          </li>
        </ul>
      </nav>
    </div>

    <!-- Bottone hamburger -->
    <button v-if="!menuOpen" class="md:hidden md:px-4 md:py-2" @click="openHamMenu">
      ☰
    </button>

    <!-- Menu mobile -->
    <nav v-if="menuOpen" class="md:hidden">
      <ul class="header-nav-mobile">
        <button v-if="menuOpen" class="md:hidden" @click="openHamMenu">
          ✕
        </button>
        <li><NuxtLink to="/" class="header-nav-item" @click="closeMenu">Home</NuxtLink></li>
        <li><NuxtLink to="/featured" class="header-nav-item" @click="closeMenu">In evidenza</NuxtLink></li>
        <li><NuxtLink to="/products" class="header-nav-item" @click="closeMenu">Prodotti</NuxtLink></li>
        <li><NuxtLink to="/fornitori" class="header-nav-item" @click="closeMenu">Fornitori</NuxtLink></li>

        <li v-if="!isLoggedIn">
          <NuxtLink to="/login" class="header-nav-item" @click="closeMenu">Accedi</NuxtLink>
          <NuxtLink to="/signup" class="header-nav-item" @click="closeMenu">Registrati</NuxtLink>
        </li>

        <li v-if="isLoggedIn">
          <NuxtLink to="/profile" class="header-nav-item" @click="closeMenu">Profilo</NuxtLink>
          <NuxtLink to="/cart" class="header-nav-item" @click="closeMenu">Carrello</NuxtLink>
        </li>
      </ul>
    </nav>

  </header>
</template>


<script setup lang="ts">
import { ref, onMounted } from 'vue'

const isLoggedIn = useState('isLoggedIn', () => false)
const menuOpen = ref(false)

const closeMenu = () => {
  menuOpen.value = false
}

onMounted(() => {
  if (typeof window !== 'undefined' && localStorage.getItem('token')) {
    isLoggedIn.value = true
  }
})

function openHamMenu() {
  menuOpen.value = !menuOpen.value

} 
</script>