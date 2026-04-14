<template>
  <header class="header">
    <NuxtLink to="/" class="header-title">Header</NuxtLink>
    <div class="header-inner">

      <!-- Menu desktop -->
      <nav class="hidden md:block">
        <ul class="header-nav">
          <li><NuxtLink to="/" class="header-nav-item">Home</NuxtLink></li>
          <li><NuxtLink to="/featured" class="header-nav-item">In evidenza</NuxtLink></li>
          <li><NuxtLink to="/search" class="header-nav-item">Prodotti</NuxtLink></li>
          <li><NuxtLink to="/fornitori" class="header-nav-item">Fornitori</NuxtLink></li>

          <li v-if="!isLoggedIn">
            <NuxtLink to="/login" class="header-nav-item">Accedi</NuxtLink>
          </li>
          <li v-if="!isLoggedIn">
            <NuxtLink to="/singup" class="header-nav-item">Registrati</NuxtLink>
          </li>

          <li v-if="isLoggedIn" class="flex flex-row gap-4">
            <ProfileCircle />
            <CartCircle />
          </li>

          <li class="header-tools hidden md:flex">
            <SearchCircle />
            <ThemeSelector />
          </li>
        </ul>
      </nav>

      
    </div>

    <!-- Bottone hamburger -->
    <Search class="md:hidden md:px-4 md:py-2 mx-10"/>
    <button v-if="!menuOpen" class="md:hidden md:px-4 md:py-2 mx-10" @click="openHamMenu">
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
        <li><NuxtLink to="/search" class="header-nav-item" @click="closeMenu">Prodotti</NuxtLink></li>
        <li><NuxtLink to="/fornitori" class="header-nav-item" @click="closeMenu">Fornitori</NuxtLink></li>

        <li v-if="!isLoggedIn">
          <NuxtLink to="/login" class="header-nav-item" @click="closeMenu">Accedi</NuxtLink>
          <NuxtLink to="/signup" class="header-nav-item" @click="closeMenu">Registrati</NuxtLink>
        </li>

        <li v-if="isLoggedIn" class="flex flex-row gap-6">
          <ProfileCircle />
          <CartCircle />
        </li>
        <li class="flex items-center gap-3"><ThemeSelector /></li>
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
