// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  build: {
    transpile: ["vuex"],
  },
  app: {
    head: {
      title: "My Nuxt App",
      meta: [
        { name: "description", content: "My amazing Nuxt.js application" },
        { charset: "utf-8" },
        { name: "viewport", content: "width=device-width, initial-scale=1" },
        { name: "tags", content: "Nuxt Seo, Js" }
      ],
      link: [
        { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
        { rel: "stylesheet", href: "/styles.css" }
      ]
    },
  },
});
