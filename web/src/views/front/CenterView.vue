<template>
  <el-card class="center-card" shadow="hover">
    <template #header>
      <span>个人中心</span>
    </template>
    <p>用户名：{{ userStore.username }}</p>
    <p>角色：{{ userStore.role }}</p>
  </el-card>
</template>

<script setup lang="ts">
import { useUserStore } from '@/stores/user'
const userStore = useUserStore()
</script>

<style lang="scss" scoped>
.center-card {
  border-radius: var(--card-radius);
  max-width: 600px;
}
</style>
