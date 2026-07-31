/**
 * 应用配置
 * 图片上传使用相对路径 - 通过代理转发到后端
 */
export const config = {
  // API 基础路径（相对路径，通过 vite 代理转发）
  baseUrl: '/api',
  // 项目名称
  projectName: '攀枝花市鲜花销售系统',
  // 文件上传接口（相对路径）
  uploadUrl: '/api/file/upload',
  // 图片访问前缀（相对路径）
  imagePrefix: '/api'
}
