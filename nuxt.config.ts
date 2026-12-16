// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  // Fase 4: mòdul de Pinia per a Nuxt (sense main.js)
  modules: ['@pinia/nuxt'],

  css: ['~/assets/css/main.css'],

  // Fase 2: URL base de l'API accessible amb useRuntimeConfig()
  runtimeConfig: {
    public: {
      apiBase: 'https://www.themealdb.com/api/json/v1/1'
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'ca' },
      titleTemplate: '%s · El col·leccionista de receptes'
    }
  }
})
