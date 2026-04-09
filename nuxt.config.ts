export default defineNuxtConfig({
  modules: [
    '@nuxtjs/tailwindcss',
  ],
  plugins: [
    '~/plugins/cookies.js',
  ],
  css: [
    '~/assets/darkTheme.css',
    '~/assets/defaultTheme.css'
  ]
});