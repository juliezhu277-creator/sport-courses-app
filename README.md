# 动起来 · 运动课程 App (MVP)

一个让用户挑选喜欢的运动课程(跑步 / 游泳 / 健身操)、跟着视频练习、喜欢后即可下单订阅的 Web 小应用。

## 技术栈

- **Next.js 14**(前端 + 后端 API 一体,部署到 Vercel 零配置)
- **MongoDB**(存储课程与订阅数据)
- 纯 CSS,无额外 UI 框架

## 功能

- 🏠 首页:浏览三大运动分类与热门课程
- 🗂️ 分类页:按跑步 / 游泳 / 健身操筛选课程
- ▶️ 课程详情:在线视频跟练 + ❤️ 喜欢
- 🛒 订阅下单:支持月付 / 季付 / 年付,数据写入 MongoDB
- 📋 我的订阅:按邮箱查询订阅记录

## 本地运行

1. 复制 `.env.example` 为 `.env.local`,填入你的 MongoDB 连接串
2. 安装依赖并填充课程数据:
   ```bash
   npm install
   npm run seed
   ```
3. 启动开发服务器:
   ```bash
   npm run dev
   ```
4. 打开 http://localhost:3000

## 部署到 Vercel

1. 在 Vercel 项目设置中添加环境变量 `MONGODB_URI`(和可选的 `MONGODB_DB`)
2. 部署后访问一次 `/api/seed` 即可初始化课程数据

> ⚠️ 数据库连接串等敏感信息只存在于 `.env.local` 与 Vercel 环境变量中,**不会**提交到代码仓库。
