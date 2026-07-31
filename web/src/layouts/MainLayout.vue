<template>
  <div class="main-layout">
    <!-- 左侧边栏 220px -->
    <aside class="sidebar" :style="{ width: '220px' }">
      <div class="logo">
        <span class="logo-text">{{ config.projectName }}</span>
      </div>
      <el-menu
        :default-active="activeMenu"
        :router="true"
        class="sidebar-menu"
        background-color="transparent"
        text-color="#333"
        active-text-color="#409EFF"
      >
        <template v-for="item in menuList" :key="item.path">
          <el-menu-item :index="item.path">
            <el-icon><component :is="item.icon" /></el-icon>
            <span>{{ item.title }}</span>
          </el-menu-item>
        </template>
      </el-menu>
    </aside>
    <!-- 右侧容器 -->
    <div class="main-container">
      <!-- 顶部导航栏 -->
      <header class="header">
        <div class="header-left">
          <el-breadcrumb separator="/">
            <el-breadcrumb-item :to="{ path: '/' }">首页</el-breadcrumb-item>
            <el-breadcrumb-item>{{ currentTitle }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="header-right">
          <span class="username">{{ userStore.username }}</span>
          <el-button type="primary" link @click="handleLogout">退出</el-button>
        </div>
      </header>
      <!-- 主内容区 -->
      <main class="content">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user'
import { config } from '@/config'
import {
  HomeFilled,
  User,
  Goods,
  Shop,
  Bell,
  DataAnalysis,
  Collection,
  Picture
} from '@element-plus/icons-vue'

const route = useRoute()
const router = useRouter()
const userStore = useUserStore()

const isAdmin = computed(() => route.path.startsWith('/admin'))

const activeMenu = computed(() => route.path)

const currentTitle = computed(() => (route.meta?.title as string) || '')

const menuList = computed(() => {
  if (isAdmin.value) {
    return [
      { path: '/admin/dashboard', title: '工作台', icon: DataAnalysis },
      { path: '/admin/yonghu', title: '用户管理', icon: User },
      { path: '/admin/shangjia', title: '商家管理', icon: Shop },
      { path: '/admin/shangpinfenlei', title: '鲜花分类', icon: Collection },
      { path: '/admin/shangpinxinxi', title: '鲜花信息', icon: Goods },
      { path: '/admin/gonggaoxinxi', title: '公告信息', icon: Bell },
      { path: '/admin/config', title: '轮播图', icon: Picture }
    ]
  }
  return [
    { path: '/home', title: '首页', icon: HomeFilled },
    { path: '/center', title: '个人中心', icon: User },
    { path: '/shangpinxinxi', title: '鲜花信息', icon: Goods },
    { path: '/shangjia', title: '商家', icon: Shop },
    { path: '/gonggaoxinxi', title: '公告信息', icon: Bell }
  ]
})

const handleLogout = () => {
  userStore.logout()
  if (isAdmin.value) {
    router.push('/admin/login')
  } else {
    router.push('/login')
  }
}
</script>

<style lang="scss" scoped>
.main-layout {
  display: flex;
  min-height: 100vh;
  background: var(--bg-color);
}

.sidebar {
  background: var(--sidebar-bg);
  box-shadow: 0 8px 32px rgba(31, 35, 41, 0.12);
  display: flex;
  flex-direction: column;
  flex-shrink: 0;

  .logo {
    padding: 20px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.06);

    .logo-text {
      font-size: 16px;
      font-weight: 600;
      color: #409EFF;
    }
  }

  .sidebar-menu {
    flex: 1;
    border: none;
    padding: 12px 0;

    :deep(.el-menu-item) {
      margin: 4px 12px;
      border-radius: var(--menu-radius);
      height: 44px;
      line-height: 44px;

      &:hover {
        background: rgba(64, 158, 255, 0.08) !important;
      }

      &.is-active {
        background: rgba(64, 158, 255, 0.12) !important;
        color: #409EFF;
      }
    }
  }
}

.main-container {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.header {
  height: 60px;
  background: var(--card-bg);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;

  .header-right {
    display: flex;
    align-items: center;
    gap: 16px;

    .username {
      color: #666;
      font-size: 14px;
    }
  }
}

.content {
  flex: 1;
  padding: 24px;
  overflow: auto;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
