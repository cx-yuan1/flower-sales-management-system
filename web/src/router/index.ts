import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'
import { useUserStore } from '@/stores/user'

const routes: RouteRecordRaw[] = [
  // 前台登录（用户登录入口）
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/LoginView.vue'),
    meta: { title: '登录', public: true }
  },
  {
    path: '/register',
    name: 'Register',
    component: () => import('@/views/RegisterView.vue'),
    meta: { title: '注册', public: true }
  },
  // 前台主布局
  {
    path: '/',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true, isFront: true },
    redirect: '/home',
    children: [
      {
        path: 'home',
        name: 'Home',
        component: () => import('@/views/front/HomeView.vue'),
        meta: { title: '首页', icon: 'HomeFilled' }
      },
      {
        path: 'center',
        name: 'Center',
        component: () => import('@/views/front/CenterView.vue'),
        meta: { title: '个人中心', icon: 'User' }
      },
      {
        path: 'shangpinxinxi',
        name: 'Shangpinxinxi',
        component: () => import('@/views/front/ShangpinxinxiView.vue'),
        meta: { title: '鲜花信息', icon: 'Goods' }
      },
      {
        path: 'shangjia',
        name: 'Shangjia',
        component: () => import('@/views/front/ShangjiaView.vue'),
        meta: { title: '商家', icon: 'Shop' }
      },
      {
        path: 'gonggaoxinxi',
        name: 'Gonggaoxinxi',
        component: () => import('@/views/front/GonggaoxinxiView.vue'),
        meta: { title: '公告信息', icon: 'Bell' }
      }
    ]
  },
  // 后台登录
  {
    path: '/admin/login',
    name: 'AdminLogin',
    component: () => import('@/views/AdminLoginView.vue'),
    meta: { title: '管理后台登录', public: true }
  },
  // 后台主布局
  {
    path: '/admin',
    component: () => import('@/layouts/MainLayout.vue'),
    meta: { requiresAuth: true, isAdmin: true },
    redirect: '/admin/dashboard',
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: () => import('@/views/admin/DashboardView.vue'),
        meta: { title: '工作台', icon: 'DataAnalysis', affix: true }
      },
      {
        path: 'yonghu',
        name: 'Yonghu',
        component: () => import('@/views/admin/YonghuManageView.vue'),
        meta: { title: '用户管理', icon: 'User' }
      },
      {
        path: 'shangjia',
        name: 'ShangjiaManage',
        component: () => import('@/views/admin/ShangjiaManageView.vue'),
        meta: { title: '商家管理', icon: 'Shop' }
      },
      {
        path: 'shangpinfenlei',
        name: 'Shangpinfenlei',
        component: () => import('@/views/admin/ShangpinfenleiManageView.vue'),
        meta: { title: '鲜花分类管理', icon: 'Collection' }
      },
      {
        path: 'shangpinxinxi',
        name: 'ShangpinxinxiManage',
        component: () => import('@/views/admin/ShangpinxinxiManageView.vue'),
        meta: { title: '鲜花信息管理', icon: 'Goods' }
      },
      {
        path: 'gonggaoxinxi',
        name: 'GonggaoxinxiManage',
        component: () => import('@/views/admin/GonggaoxinxiManageView.vue'),
        meta: { title: '公告信息管理', icon: 'Bell' }
      },
      {
        path: 'config',
        name: 'Config',
        component: () => import('@/views/admin/ConfigManageView.vue'),
        meta: { title: '轮播图管理', icon: 'Picture' }
      }
    ]
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, _from, next) => {
  const userStore = useUserStore()
  userStore.initFromStorage()

  if (to.meta.public) {
    next()
    return
  }

  const hasToken = userStore.token
  if (!hasToken) {
    if (to.path.startsWith('/admin')) {
      next('/admin/login')
    } else {
      next('/login')
    }
    return
  }

  next()
})

export default router
