import { createRouter, createWebHistory } from 'vue-router'

import DefaultLayout from '../components/layout/DefaultLayout.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: DefaultLayout,
      meta:{
        layout:null
      }
    }
  ]
})

export default router