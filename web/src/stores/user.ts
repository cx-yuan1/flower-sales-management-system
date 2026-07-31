import { defineStore } from 'pinia'
import { ref } from 'vue'

export type UserRole = 'yonghu' | 'shangjia' | 'users'

export const useUserStore = defineStore('user', () => {
  const token = ref<string>('')
  const username = ref<string>('')
  const role = ref<string>('')
  const tableName = ref<string>('')
  const isAdmin = ref<boolean>(false)

  const setFrontUser = (data: { token: string; username: string; role: string; tableName: string }) => {
    token.value = data.token
    username.value = data.username
    role.value = data.role
    tableName.value = data.tableName
    isAdmin.value = false
    localStorage.setItem('frontToken', data.token)
    localStorage.setItem('username', data.username)
    localStorage.setItem('frontRole', data.role)
    localStorage.setItem('UserTableName', data.tableName)
  }

  const setAdminUser = (data: { token: string; username: string; role: string; tableName: string }) => {
    token.value = data.token
    username.value = data.username
    role.value = data.role
    tableName.value = data.tableName
    isAdmin.value = true
    localStorage.setItem('adminToken', data.token)
    localStorage.setItem('adminName', data.username)
    localStorage.setItem('role', data.role)
    localStorage.setItem('sessionTable', data.tableName)
  }

  const logout = () => {
    token.value = ''
    username.value = ''
    role.value = ''
    tableName.value = ''
    isAdmin.value = false
    localStorage.removeItem('frontToken')
    localStorage.removeItem('adminToken')
    localStorage.removeItem('username')
    localStorage.removeItem('adminName')
    localStorage.removeItem('frontRole')
    localStorage.removeItem('role')
    localStorage.removeItem('UserTableName')
    localStorage.removeItem('sessionTable')
  }

  const initFromStorage = () => {
    const adminToken = localStorage.getItem('adminToken')
    const frontToken = localStorage.getItem('frontToken')
    if (adminToken) {
      token.value = adminToken
      username.value = localStorage.getItem('adminName') || ''
      role.value = localStorage.getItem('role') || ''
      tableName.value = localStorage.getItem('sessionTable') || ''
      isAdmin.value = true
    } else if (frontToken) {
      token.value = frontToken
      username.value = localStorage.getItem('username') || ''
      role.value = localStorage.getItem('frontRole') || ''
      tableName.value = localStorage.getItem('UserTableName') || ''
      isAdmin.value = false
    }
  }

  return {
    token,
    username,
    role,
    tableName,
    isAdmin,
    setFrontUser,
    setAdminUser,
    logout,
    initFromStorage
  }
})
