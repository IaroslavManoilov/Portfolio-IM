import { defineNuxtConfig } from "nuxt/config";

export default defineNuxtConfig({
  compatibilityDate: "2026-06-05",

  devtools: {
    enabled: false
  },

  css: ["~/assets/css/main.css"],

  app: {
    head: {
      title: "Iaroslav Manoilov — Portfolio",
      meta: [
        {
          name: "description",
          content:
            "Portfolio of Iaroslav Manoilov — Junior Frontend Developer and Content Creator."
        }
      ]
    }
  }
});