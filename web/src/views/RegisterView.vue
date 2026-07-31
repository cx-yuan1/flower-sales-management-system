<template>
  <div class="register-page">
    <el-card class="register-card">
      <h2>注册</h2>
      <p>注册功能请参考原项目实现，或联系管理员开通。</p>
      <el-button type="primary" @click="$router.push('/login')">返回登录</el-button>
    </el-card>
  </div>
</template>

<script setup lang="ts">
</script>

<style lang="scss" scoped>
.register-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-color);
}

.register-card {
  width: 400px;
  border-radius: var(--card-radius);
  text-align: center;

  h2 {
    margin-bottom: 16px;
  }

  p {
    color: #666;
    margin-bottom: 24px;
  }
}
</style>
