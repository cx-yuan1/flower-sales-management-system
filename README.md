# 🌸 鲜花销售管理系统

# 获取方式---本文件是项目的部分文件，有需要可看【煮页】

# 联系🐧: 3660038549

<br>

## 项目简介

本项目用于实现鲜花销售业务的信息化管理，前台提供用户/商家登录注册、鲜花浏览、商家查看、公告查看、个人中心等功能；后台提供管理员/商家登录入口，并按角色维护用户、商家、鲜花分类、鲜花信息、公告信息、轮播图等基础数据。

## 技术栈

### 后端

- Java 8
- Spring Boot 2.2.2.RELEASE
- Spring MVC
- MyBatis + MyBatis-Plus
- Apache Shiro
- MySQL
- Maven

### 前端

- Vue 3
- Vite 5
- TypeScript
- Vue Router
- Pinia
- Element Plus
- Axios
- ECharts / vue-echarts
- Sass

## 目录结构

```text
flower-sales
├── db/                                  # 数据库脚本
│   └── springboot0c5eb675.sql
├── src/main/java/com/                   # 后端源码
│   ├── controller/                      # 控制器接口
│   ├── service/                         # 业务服务
│   ├── dao/                             # 数据访问层
│   ├── entity/                          # 实体类
│   ├── config/                          # 后端配置
│   └── SpringbootSchemaApplication.java # 后端启动类
├── src/main/resources/
│   ├── application.yml                  # 后端配置文件
│   ├── mapper/                          # MyBatis XML
│   └── static/upload/                   # 静态上传资源
├── web/                                 # Vue 3 前端项目
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
├── pom.xml                              # Maven 配置
└── README.md
```

## 功能模块

### 前台功能

1. 用户、商家登录与注册。
2. 首页信息展示。
3. 鲜花信息浏览与详情查看。
4. 商家信息浏览。
5. 公告信息浏览。
6. 个人中心与基础资料维护。

### 后台功能

1. 管理员、商家后台登录。
2. 工作台数据概览。
3. 用户信息管理。
4. 商家信息管理。
5. 鲜花分类管理。
6. 鲜花信息管理。
7. 公告信息管理。
8. 轮播图配置管理。
9. 图片、头像等文件上传与访问。

## 环境要求

- JDK：1.8
- Maven：3.6+
- MySQL：5.7 / 8.0
- Node.js：建议 18 或 20
- IDE：IntelliJ IDEA、VS Code / WebStorm
- 浏览器：Chrome、Edge 等现代浏览器

## 数据库配置

1. 创建数据库：

```sql
CREATE DATABASE springboot0c5eb675 DEFAULT CHARACTER SET utf8 COLLATE utf8_general_ci;
```

2. 导入数据库脚本：

```bash
mysql -u root -p springboot0c5eb675 < db/springboot0c5eb675.sql
```

3. 修改后端数据库连接配置：`src/main/resources/application.yml`

```yaml
spring:
  datasource:
    driverClassName: com.mysql.cj.jdbc.Driver
    url: jdbc:mysql://127.0.0.1:3306/springboot0c5eb675?useUnicode=true&characterEncoding=utf-8&useJDBCCompliantTimezoneShift=true&useLegacyDatetimeCode=false&serverTimezone=GMT%2B8&useSSL=false
    username: root
    password: 123456
```

> 如果本机 MySQL 用户名、密码或端口不同，请按实际环境修改。

## 后端启动

### IDEA 启动

1. 使用 IntelliJ IDEA 打开项目根目录。
2. 等待 Maven 自动下载依赖。
3. 确认 `src/main/resources/application.yml` 中数据库配置正确。
4. 运行启动类：

```text
src/main/java/com/SpringbootSchemaApplication.java
```

前端已在 `web/vite.config.ts` 中配置代理：请求 `/api` 会转发到 `http://localhost:8080/springboot0c5eb675`。

## 前端打包

```bash
cd web
npm run build
```

打包产物输出到：

```text
web/dist
```

如需预览打包结果：

```bash
npm run preview
```

## 默认账号

### 管理员

- 登录入口：`/admin/login`
- 角色：管理员
- 账号：`admin`
- 密码：`admin`

### 商家

- 前台入口：`/login`
- 后台入口：`/admin/login`
- 角色：商家
- 账号：`商家账号1`
- 密码：`123456`

### 用户

- 登录入口：`/login`
- 角色：用户
- 账号：`账号1`
- 密码：`123456`

> 数据库脚本中还内置了多组演示账号，例如 `账号2`、`商家账号2` 等，默认密码均为 `123456`。

## 主要访问地址

| 地址 | 说明 |
| --- | --- |
| `http://localhost:5173/login` | 前台用户/商家登录 |
| `http://localhost:5173/register` | 前台用户/商家注册 |
| `http://localhost:5173/home` | 前台首页 |
| `http://localhost:5173/center` | 个人中心 |
| `http://localhost:5173/shangpinxinxi` | 鲜花信息 |
| `http://localhost:5173/shangjia` | 商家信息 |
| `http://localhost:5173/gonggaoxinxi` | 公告信息 |
| `http://localhost:5173/admin/login` | 管理后台登录 |
| `http://localhost:5173/admin/dashboard` | 后台工作台 |
| `http://localhost:5173/admin/yonghu` | 用户管理 |
| `http://localhost:5173/admin/shangjia` | 商家管理 |
| `http://localhost:5173/admin/shangpinfenlei` | 鲜花分类管理 |
| `http://localhost:5173/admin/shangpinxinxi` | 鲜花信息管理 |
| `http://localhost:5173/admin/gonggaoxinxi` | 公告信息管理 |
| `http://localhost:5173/admin/config` | 轮播图管理 |

## 常用接口说明

后端上下文路径为：

```text
/springboot0c5eb675
```


实际后端地址会被 Vite 代理转发为：

```text
http://localhost:8080/springboot0c5eb675/对应接口
```

## 开发说明

- 后端端口：`8080`
- 后端上下文：`/springboot0c5eb675`
- 前端端口：`5173`
- 前端 API 基础路径：`/api`
- 上传文件默认访问目录：`src/main/resources/static/upload/`
- 数据库脚本：`db/springboot0c5eb675.sql`


#### 项目截图

项目运行后可查看以下页面效果：

![img.png](images/img.png)
![img_1.png](images/img_1.png)
![img_2.png](images/img_2.png)
![img_3.png](images/img_3.png)
![img_4.png](images/img_4.png)
![img_5.png](images/img_5.png)
![img_6.png](images/img_6.png)
![img_7.png](images/img_7.png)
![img_8.png](images/img_8.png)


## 常见问题

### 1. 前端接口请求失败

请确认后端已启动，并检查 `web/vite.config.ts` 中代理地址是否为：

```ts
target: 'http://localhost:8080'
```

同时确认 `rewrite` 会将 `/api` 转发到 `/springboot0c5eb675`。

### 2. 后端启动失败，提示数据库连接异常

请确认：

- MySQL 服务已启动。
- 数据库 `springboot0c5eb675` 已创建并导入 SQL。
- `application.yml` 中 `username`、`password`、端口和数据库名正确。

### 3. 端口被占用

- 后端端口可在 `src/main/resources/application.yml` 中修改 `server.port`。
- 前端端口可在 `web/vite.config.ts` 中修改 `server.port`。



