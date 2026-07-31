<template>
  <div class="login-page">
    <div class="login-bg">
      <div class="svg-pattern"></div>
    </div>
    <div class="login-card">
      <h1 class="title">攀枝花市鲜花销售系统</h1>
      <p class="subtitle">管理后台登录</p>

      <el-form ref="formRef" :model="form" :rules="rules" class="login-form">
        <el-form-item prop="username">
          <el-input
            v-model="form.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          />
        </el-form-item>
        <el-form-item prop="password">
          <el-input
            v-model="form.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>

        <el-form-item v-if="roles.length > 1" prop="role">
          <el-radio-group v-model="form.role" size="large">
            <el-radio v-for="item in roles" :key="item.tableName" :label="item.roleName">
              {{ item.roleName }}
            </el-radio>
          </el-radio-group>
        </el-form-item>

        <el-form-item>
          <el-button type="primary" size="large" :loading="loading" @click="handleLogin" class="login-btn">
            登录
          </el-button>
        </el-form-item>
        <div class="links">
          <router-link to="/login" class="link">用户登录</router-link>
          <router-link v-if="roles.some(r => r.hasBackRegister === '是')" to="/admin/register" class="link">
            注册商家
          </router-link>
        </div>
      </el-form>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage, type FormInstance, type FormRules } from 'element-plus'
import http from '@/utils/http'
import { useUserStore } from '@/stores/user'

const router = useRouter()
const userStore = useUserStore()

const formRef = ref<FormInstance>()
const loading = ref(false)

const roles = ref<Array<{ tableName: string; roleName: string; hasBackLogin?: string; hasBackRegister?: string }>>([])

const form = reactive({
  username: '',
  password: '',
  role: ''
})

const rules: FormRules = {
  username: [{ required: true, message: '请输入用户名', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
}

const menuList = [
  { tableName: 'users', roleName: '管理员', hasBackLogin: '是', hasBackRegister: '否' },
  { tableName: 'shangjia', roleName: '商家', hasBackLogin: '是', hasBackRegister: '是' }
]

onMounted(() => {
  roles.value = menuList.filter(r => r.hasBackLogin === '是')
  if (roles.value.length === 1) {
    form.role = roles.value[0].roleName
  }
})

const handleLogin = async () => {
  if (roles.value.length > 1 && !form.role) {
    ElMessage.warning('请选择角色')
    return
  }
  const tableName = roles.value.find(r => r.roleName === form.role)?.tableName || roles.value[0].tableName

  await formRef.value?.validate().catch(() => {})
  loading.value = true
  try {
    const { data } = await http.get(`${tableName}/login`, {
      params: { username: form.username, password: form.password }
    })
    if (data.code === 0) {
      userStore.setAdminUser({
        token: data.token,
        username: form.username,
        role: form.role || roles.value[0].roleName,
        tableName
      })
      ElMessage.success('登录成功')
      router.push('/admin')
    } else {
      ElMessage.error(data.msg || '登录失败')
    }
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  overflow: hidden;
}

.login-bg {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, #1e3c4f 0%, #2a5f7a 50%, #3d8ba5 100%);
  z-index: 0;

  .svg-pattern {
    position: absolute;
    inset: 0;
    background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
    opacity: 0.5;
  }
}

.login-card {
  position: relative;
  z-index: 1;
  width: 420px;
  padding: 48px 40px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(31, 35, 41, 0.12);

  .title {
    font-size: 24px;
    font-weight: 600;
    color: #333;
    text-align: center;
    margin-bottom: 8px;
  }

  .subtitle {
    font-size: 14px;
    color: #666;
    text-align: center;
    margin-bottom: 32px;
  }

  .login-form {
    :deep(.el-input__wrapper) {
      border-radius: 8px;
    }
  }

  .login-btn {
    width: 100%;
    border-radius: 8px;
    height: 44px;
  }

  .links {
    display: flex;
    justify-content: center;
    gap: 24px;
    margin-top: 16px;

    .link {
      color: #409EFF;
      font-size: 14px;
      text-decoration: none;

      &:hover {
        text-decoration: underline;
      }
    }
  }
}
</style>
