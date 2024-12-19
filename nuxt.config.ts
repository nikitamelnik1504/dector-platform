// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
  devtools: {enabled: true},
  modules: ["nuxt-quasar-ui"],
  quasar: {
    sassVariables: "assets/style/quasar.variables.sass",
  },
  runtimeConfig: {
    public: {
      dectorBaseUrl: process.env.DECTOR_BASE_URL,
    }
  },
  router: {
    middleware: ['auth', 'jobs']
  },
  compatibilityDate: "2024-09-13"
})