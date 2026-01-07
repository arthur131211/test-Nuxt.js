export default defineNuxtConfig({
  modules: [
    'usebootstrap'
  ],

  app: {
    head: {
      title: 'Test Nuxt.js',
      meta: [
        { name: 'charset', content: 'utf-8' }
      ],
      /* link: [
        { rel: 'stylesheet', href: 'css' }
      ] */
    }
  },

  compatibilityDate: '2024-11-06'
})