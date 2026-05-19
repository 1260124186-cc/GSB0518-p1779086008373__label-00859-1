# JavaScript 快速入门

## 1 如何运行

### 本地开发
```bash
cd frontend-admin
npm install
npm run dev
```

### Docker 部署
```bash
docker compose up -d --build
```
访问地址：`http://localhost:8080`

## 2 服务说明

| 服务 | 端口 | 描述 |
| --- | --- | --- |
| web | 8080 | Nginx 静态服务器，托管 Vue 应用 |

## 3 测试账号

本静态教学网站无需登录认证。

## 4 题目内容

请用web技术完成这个JavaScript快速入门教学的构建，并遵循以下规则：
1. 每一个知识点都用一个文件夹存放，一个知识板块用一个大的文件夹存放，如 数组 > 数组的排序
2. 页面的装饰和动画都尽量独立成独立文件存放在 `collectionLib` 文件夹下
3. 首页要以卡片的形式罗列各个知识板块，板块内的每个知识点都可以直接点击跳转，每个卡片大小都要一样大，多出的知识点以折叠卡片待展开的形式先隐藏起来
4. 知识讲解时出现代码时要提供一键复制功能，实现相关功能的代码应存放在同一个文件夹里，并存放在 `api` 文件夹下以供调用，并预留好传参接口以便传出

## 5 项目结构

```
frontend-admin/
├── src/
│   ├── api/                          # 工具函数（代码复制等）
│   │   └── utils.ts
│   ├── collectionLib/                # 装饰和动画组件
│   │   ├── GradientBackground.vue
│   │   ├── FloatingShapes.vue
│   │   └── FadeTransition.vue
│   ├── components/                   # 通用组件
│   │   ├── CodeBlock.vue             # 代码块（含复制功能）
│   │   └── KnowledgeCard.vue         # 知识卡片
│   ├── views/                        # 页面
│   │   ├── Home.vue                  # 首页
│   │   ├── NotFound.vue              # 404页面
│   │   └── knowledge/                # 知识点页面
│   │       ├── basics/               # 基础板块
│   │       ├── array/                # 数组板块
│   │       ├── functions/            # 函数板块
│   │       ├── objects/              # 对象板块
│   │       ├── async/                # 异步板块
│   │       └── dom/                  # DOM板块
│   ├── router/                       # 路由配置
│   ├── App.vue
│   └── main.ts
├── .env.example                      # 环境变量模板
├── .eslintrc.cjs                     # ESLint 配置
├── .prettierrc                       # Prettier 配置
├── Dockerfile
├── nginx.conf
└── package.json
```
