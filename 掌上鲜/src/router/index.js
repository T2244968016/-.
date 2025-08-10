import { createRouter, createWebHashHistory } from 'vue-router'
import { showToast } from 'vant'
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    {
      path: '/',
      component: () => import('../views/home/index.vue')
    },
    {
      path: '/home',
      component: () => import('../views/home/index.vue')
    },
    {
      path: '/order',
      component: () => import('../views/order/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/mine',
      component: () => import('../views/mine/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/cart',
      component: () => import('../views/cart/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/store',
      component: () => import('../views/store/index.vue'),
    },
    {
      path: '/createOrder',
      component: () => import('../views/createOrder/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/address',
      component: () => import('../views/address/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/addressEdit',
      component: () => import('../views/addressEdit/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/userInfoEdit',
      component: () => import('../views/userInfoEdit/index.vue'),
      meta: {
        isAuth: true
      }
    },
    {
      path: '/login',
      component: () => import('../views/login/index.vue')
    },
    {
      path: '/register',
      component: () => import('../views/register/index.vue')
    },

  ]
})
router.beforeEach((to, from, next) => {
  if (to.meta.isAuth) {
    // 登陆了以后，会在localstorege里面存储标识
    if (localStorage.isLogin == 'login') {
      next()
    } else {
      next('/login')
      showToast('请先登录')
    }
  } else {
    next()
  }
})

export default router