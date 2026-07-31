<template>
  <div class="home-view">
    <div class="welcome-section">
      <h2>欢迎来到 {{ config.projectName }}</h2>
      <p>精选鲜花，品质生活</p>
    </div>
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover" class="nav-card" @click="$router.push('/shangpinxinxi')">
          <el-icon :size="40" color="#409EFF"><Goods /></el-icon>
          <span>鲜花信息</span>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="nav-card" @click="$router.push('/shangjia')">
          <el-icon :size="40" color="#67C23A"><Shop /></el-icon>
          <span>商家</span>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="nav-card" @click="$router.push('/gonggaoxinxi')">
          <el-icon :size="40" color="#E6A23C"><Bell /></el-icon>
          <span>公告信息</span>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="nav-card" @click="$router.push('/center')">
          <el-icon :size="40" color="#F56C6C"><User /></el-icon>
          <span>个人中心</span>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup lang="ts">
import { config } from '@/config'
import { Goods, Shop, Bell, User } from '@element-plus/icons-vue'
</script>

<style lang="scss" scoped>
.home-view {
  .welcome-section {
    background: linear-gradient(135deg, #409EFF 0%, #66b1ff 100%);
    border-radius: var(--card-radius);
    padding: 32px;
    color: #fff;
    margin-bottom: 24px;
    box-shadow: var(--card-shadow);

    h2 {
      font-size: 24px;
      margin-bottom: 8px;
    }

    p {
      font-size: 14px;
      opacity: 0.9;
    }
  }

  .nav-card {
    border-radius: var(--card-radius);
    cursor: pointer;
    text-align: center;
    padding: 24px;

    &:hover {
      box-shadow: var(--card-shadow-hover);
    }

    span {
      display: block;
      margin-top: 12px;
      font-size: 16px;
    }
  }
}
</style>
