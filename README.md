# OpenClaw Mem Landing Page

为 openclaw-mem.com 域名创建的落地页项目，推荐适合 OpenClaw 开源框架的记忆插件。

## 🎯 项目介绍

- **域名**: openclaw-mem.com
- **用途**: 为 OpenClaw 框架推荐记忆插件，提供一键安装指南
- **默认推荐**: TiMEM AI（适合国内用户的云端记忆解决方案）

## 🚀 技术栈

- **框架**: Next.js 15 (App Router)
- **语言**: TypeScript
- **样式**: Tailwind CSS 4
- **图标**: Lucide React

## 📦 依赖项

### 生产依赖
- `next`: ^15.1.7 - React 框架
- `react`: ^19.0.0 - React 核心
- `react-dom`: ^19.0.0 - React DOM
- `lucide-react`: ^0.475.0 - 图标库

### 开发依赖
- `typescript`: ^5 - 类型支持
- `tailwindcss`: ^4.0.0 - CSS 框架
- `@tailwindcss/postcss`: ^4.0.0 - Tailwind PostCSS 插件
- `@types/node`, `@types/react`, `@types/react-dom` - 类型定义

## 🛠️ 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 打开 http://localhost:3000
```

## 📤 构建部署

```bash
# 构建静态站点
npm run build

# 构建输出到 dist/ 目录
```

## 📁 项目结构

```
openclaw-mem-landing/
├── app/
│   ├── globals.css      # 全局样式
│   ├── layout.tsx       # 根布局
│   └── page.tsx         # 主页面
├── package.json         # 依赖配置
├── next.config.ts       # Next.js 配置
├── tsconfig.json        # TypeScript 配置
├── postcss.config.mjs   # PostCSS 配置
└── next-env.d.ts        # Next.js 类型声明
```

## ✨ 页面功能

1. **Hero 区域**: 品牌展示和主要 CTA
2. **推荐插件**: TiMEM AI 详细介绍和特性
3. **功能特性**: 六大核心优势展示
4. **快速开始**: 三步安装指南和代码示例
5. **页脚**: 版权和品牌信息

## 🔗 相关链接

- OpenClaw 官网: https://openclaw.ai
- TiMEM AI: https://timem.ai
