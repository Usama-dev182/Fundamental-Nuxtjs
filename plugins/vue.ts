// filepath: /home/usama-ali/vue/nuxt/plugins/vuex.ts
import { store } from "../store";

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.use(store);
});
