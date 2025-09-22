import { createRouter, createWebHashHistory } from 'vue-router'

const router = createRouter({
  history: createWebHashHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/room-engine',
    },
    // {
    //   path: '/trtc-sdk',
    //   name: 'trtc-sdk',
    //   component: () => import('../views/TRTCSDKView.vue'),
    // },
    {
      path: '/room-engine',
      name: 'room-engine',
      component: () => import('../views/RoomEngineView.vue'),
    },
    // {
    //   path: '/room-kit',
    //   name: 'room-kit',
    //   component: () => import('../views/RoomKitView.vue'),
    // },
  ],
})

export default router
