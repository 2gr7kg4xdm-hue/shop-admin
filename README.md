# shop-admin

基于 Vue 3 的电商后台管理系统，涵盖商品、订单、用户、权限等核心业务模块。

## 技术栈

**核心框架：** Vue 3 + Vue Router + Pinia + Vite
**UI 组件库：** Element Plus
**样式方案：** WindiCSS + Tailwind CSS
**其他依赖：** Axios、ECharts、TinyMCE、VueUse、GSAP、NProgress

## 功能模块

| 模块 | 功能 |
|------|------|
| 仪表盘 | 数据统计卡片、图表可视化、快速导航 |
| 商品管理 | 商品 CRUD、轮播图、富文本编辑、多规格 SKU 管理 |
| 订单管理 | 订单列表、物流查询、退款审核、Excel 导出 |
| 用户管理 | 用户列表、状态管理 |
| 商品分类 | 分类树形 CRUD、商品关联 |
| 评论管理 | 评论列表、审核、回复 |
| 优惠券 | 优惠券 CRUD、状态管理 |
| 会员等级 | 会员等级 CRUD |
| 规格管理 | 全局 SKU 规格模板 |
| 图库管理 | 图片上传、分类、批量管理 |
| 公告管理 | 公告 CRUD |
| 分销管理 | 推广员、推广订单、分销设置 |
| 系统设置 | 基础配置、交易设置、物流设置 |
| 权限管理 | 管理员、角色、权限规则，RBAC 权限控制 |

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览构建结果
npm run preview
```

## 项目结构

```
src/
├── api/          # API 请求模块
├── assets/       # 静态资源
├── components/   # 全局通用组件
├── composables/  # 组合式函数
├── directives/   # 自定义指令（v-permission）
├── router/       # 路由配置 & 导航守卫
├── store/        # Pinia 状态管理
├── utils/        # 工具函数
├── views/        # 页面视图
│   ├── layout/   # 主布局（侧边栏、顶栏、标签导航）
│   ├── login/    # 登录
│   └── ...       # 各功能模块页面
├── App.vue
├── main.js
└── style.css
```

## 开发说明

开发模式下 Vite 将 `/api` 请求代理至 `http://ceshi13.dishait.cn`，并去除 `/api` 前缀。如需修改代理目标，编辑 `vite.config.ts` 中的 `server.proxy` 配置。
