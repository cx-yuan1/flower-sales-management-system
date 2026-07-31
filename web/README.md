# 攀枝花市鲜花销售系统 - 前端

Vue 3 + TypeScript + Element Plus + ECharts + Pinia 前后端分离项目。

## 技术栈

- Vue 3
- TypeScript
- Element Plus
- ECharts
- Vue Router
- Pinia
- Vite

## 项目结构

```
web/
├── src/
│   ├── components/     # 公共组件（含 FileUpload 图片上传，使用相对路径）
│   ├── config/         # 配置（API 使用相对路径 /api）
│   ├── layouts/        # 布局（MainLayout 左右分栏 220px）
│   ├── router/         # 路由
│   ├── stores/         # Pinia 状态
│   ├── styles/         # 全局样式
│   ├── utils/          # 工具（http、image）
│   └── views/          # 页面
│       ├── front/      # 前台（用户登录后）
│       └── admin/      # 后台（管理员/商家登录后）
├── index.html
├── package.json
└── vite.config.ts
```

## 设计规范

- **配色**：主色 #409EFF，背景 #f5f7fa，侧边栏渐变
- **圆角**：卡片 12-16px，按钮/菜单 8px
- **阴影**：卡片 0 8px 32px rgba(31,35,41,0.12)
- **表格**：统一 min-width，无 fixed 列

## 启动

```bash
cd web
npm install
npm run dev
```

前端默认运行在 http://localhost:5173，API 通过 `/api` 代理到后端 `http://localhost:8080/springboot0c5eb675`。

## 构建

```bash
npm run build
```

构建产物在 `dist/`，可部署到 Nginx 等静态服务器，并配置 `/api` 反向代理到后端。

## 图片上传

- 上传接口：`/api/file/upload`（相对路径）
- 存储格式：`upload/xxx.jpg`
- 展示时通过 `getImageUrl()` 拼接 `/api/upload/xxx.jpg`
