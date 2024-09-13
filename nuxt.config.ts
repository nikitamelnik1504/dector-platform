// https://nuxt.com/docs/api/configuration/nuxt-config
// @ts-ignore
export default defineNuxtConfig({
  devtools: {enabled: true},
  modules: ["nuxt-quasar-ui", "@kgierke/nuxt-basic-auth"],
  quasar: {
    sassVariables: "assets/style/quasar.variables.sass",
  },
  runtimeConfig: {
    public: {
      dectorBaseUrl: process.env.DECTOR_BASE_URL,
    }
  },
  basicAuth: {
    enabled: true,
    users: [
      {
        username: "admin",
        password: "dector2024",
      },
    ],
  },
  compatibilityDate: "2024-09-13"
})