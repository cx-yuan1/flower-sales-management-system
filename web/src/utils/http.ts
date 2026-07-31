import axios from 'axios'
import router from '@/router'
import { config } from '@/config'

const http = axios.create({
  baseURL: config.baseUrl,
  timeout: 60000,
  headers: {
    'Content-Type': 'application/json; charset=utf-8'
  }
})

// 获取 token（优先后台 token，其次前台 token）
const getToken = () => {
  return localStorage.getItem('adminToken') || localStorage.getItem('frontToken') || ''
}

// 请求拦截
http.interceptors.request.use(
  (cfg) => {
    const token = getToken()
    if (token) {
      cfg.headers['Token'] = token
    }
    return cfg
  },
  (err) => Promise.reject(err)
)

// 响应拦截
http.interceptors.response.use(
  (res) => {
    if (res.data?.code === 401) {
      const isAdmin = router.currentRoute.value.path.startsWith('/admin')
      if (isAdmin) {
        router.push('/admin/login')
      } else {
        router.push('/login')
      }
    }
    return res
  },
  (err) => Promise.reject(err)
)

export default http
