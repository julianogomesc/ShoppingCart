// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/ui',
    '@pinia/nuxt',
  ],
  css: ['~/assets/css/main.css'],

  ui: {
    theme: {
      colors: ['primary', 'secondary', 'blubrand']
    }
  },
  fonts: {
    families: [
      {
        name: 'Open Sans',
        provider: 'google', // pode ser 'google' ou 'none' se local
        weights: [300, 400, 600, 700],
        styles: ['normal', 'italic'],
      },
    ],
  },
})
