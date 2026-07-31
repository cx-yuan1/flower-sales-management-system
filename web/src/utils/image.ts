import { config } from '@/config'

/**
 * 获取图片完整 URL（使用相对路径）
 * 存储格式：upload/xxx.jpg 或 http://...
 */
export function getImageUrl(path: string | undefined): string {
  if (!path) return ''
  const p = (path.split(',')[0] || '').trim()
  if (!p) return ''
  if (p.startsWith('http')) return p
  const base = config.baseUrl.replace(/\/$/, '')
  const url = p.startsWith('/') ? p : `/${p}`
  return `${base}${url}`
}
