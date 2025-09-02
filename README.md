# ReactTech - React + Ant Design 炫酷响应式官网

一个基于 React 18 + Ant Design + TypeScript + Vite 构建的现代化企业官网，具有美观的UI设计和丰富的动画效果。

## ✨ 特性

- 🚀 **现代化技术栈** - React 18 + TypeScript + Vite
- 🎨 **美观的UI设计** - 基于 Ant Design 5.x 组件库
- 📱 **响应式设计** - 完美适配各种屏幕尺寸
- 🎭 **丰富的动画** - 使用 Framer Motion 实现流畅动画
- 🎯 **SEO友好** - 支持服务端渲染和SEO优化
- 🔧 **开发体验** - 热重载、TypeScript支持、ESLint
- 📦 **模块化架构** - 组件化开发，易于维护和扩展
## 支持作者

请作者喝杯咖啡吧！(微信号：qq854662971)
## 🛠️ 技术栈

### 核心框架
- **React 18** - 现代化的React框架
- **TypeScript** - 类型安全的JavaScript
- **Vite** - 快速的构建工具

### UI组件库
- **Ant Design 5.x** - 企业级UI设计语言
- **Ant Design Icons** - 丰富的图标库
- **Styled Components** - CSS-in-JS样式方案

### 动画和交互
- **Framer Motion** - 强大的动画库
- **GSAP** - 高性能动画引擎

### 开发工具
- **ESLint** - 代码质量检查
- **Prettier** - 代码格式化
- **Sass** - CSS预处理器

## 📁 项目结构

```
react-website-page/
├── public/                 # 静态资源
│   └── vite.svg           # 网站图标
├── src/                   # 源代码
│   ├── components/        # 公共组件
│   │   ├── Header.tsx     # 头部导航组件
│   │   └── Footer.tsx     # 底部组件
│   ├── pages/             # 页面组件
│   │   ├── Home.tsx       # 首页
│   │   ├── About.tsx      # 关于我们
│   │   ├── Services.tsx   # 服务页面
│   │   ├── Portfolio.tsx  # 作品集
│   │   └── Contact.tsx    # 联系我们
│   ├── styles/            # 样式文件
│   │   ├── variables.scss # SCSS变量
│   │   └── global.scss    # 全局样式
│   ├── App.tsx            # 根组件
│   └── main.tsx           # 入口文件
├── package.json           # 项目配置
├── vite.config.ts         # Vite配置
├── tsconfig.json          # TypeScript配置
└── README.md              # 项目说明
```

## 🚀 快速开始

### 环境要求

- Node.js >= 16.0.0
- npm >= 8.0.0 或 yarn >= 1.22.0

### 安装依赖

```bash
npm install
# 或
yarn install
```

### 启动开发服务器

```bash
npm run dev
# 或
yarn dev
```

访问 [http://localhost:3001](http://localhost:3001) 查看项目。

### 构建生产版本

```bash
npm run build
# 或
yarn build
```

### 预览生产版本

```bash
npm run preview
# 或
yarn preview
```

## 📱 页面功能

### 🏠 首页 (Home)
- **Hero区域** - 吸引人的首屏展示
- **服务展示** - Tab切换展示核心服务
- **特色功能** - 网格布局展示公司优势
- **数据统计** - 动态数字展示项目成果
- **行动号召** - 引导用户进行下一步操作

### 👥 关于我们 (About)
- **公司介绍** - 企业文化和价值观
- **发展历程** - 时间线展示公司成长
- **团队介绍** - 核心团队成员展示

### 🛠️ 服务 (Services)
- **服务列表** - 详细的服务项目介绍
- **服务流程** - 清晰的服务步骤说明
- **服务优势** - 突出公司的核心竞争力

### 💼 作品集 (Portfolio)
- **项目展示** - 精选项目案例
- **分类筛选** - 按技术类型筛选项目
- **项目详情** - 模态框展示项目详细信息
- **成果统计** - 项目数据统计展示

### 📞 联系我们 (Contact)
- **联系表单** - 完整的联系表单
- **联系信息** - 多种联系方式展示
- **地图位置** - 公司位置展示

## 🎨 设计特色

### 视觉设计
- **渐变色彩** - 现代化的渐变色彩搭配
- **卡片设计** - 统一的卡片式布局
- **图标系统** - 丰富的图标使用
- **响应式布局** - 完美适配各种设备

### 动画效果
- **页面切换** - 流畅的页面转场动画
- **滚动动画** - 基于滚动位置的动画触发
- **悬停效果** - 丰富的鼠标悬停交互
- **加载动画** - 优雅的加载状态展示

### 用户体验
- **导航体验** - 清晰的导航结构
- **内容层次** - 合理的信息架构
- **交互反馈** - 及时的操作反馈
- **性能优化** - 快速的页面加载

## 🔧 自定义配置

### 主题定制

项目使用 Ant Design 的主题系统，可以在 `src/main.tsx` 中修改主题配置：

```typescript
const theme = {
  token: {
    colorPrimary: '#667eea', // 主色调
    borderRadius: 8,         // 圆角大小
    // ... 更多配置
  }
}
```

### 样式变量

在 `src/styles/variables.scss` 中定义全局样式变量：

```scss
$primary-color: #667eea;
$secondary-color: #764ba2;
// ... 更多变量
```

## 📦 部署

### 静态部署

构建完成后，将 `dist` 目录部署到任何静态文件服务器：

```bash
npm run build
# 将 dist 目录上传到服务器
```

### Vercel 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 部署
vercel
```

### Netlify 部署

```bash
# 安装 Netlify CLI
npm i -g netlify-cli

# 部署
netlify deploy --prod --dir=dist
```

## 🤝 贡献

欢迎提交 Issue 和 Pull Request 来改进项目。

## 📄 许可证

MIT License

## 🙏 致谢

感谢以下开源项目的支持：

- [React](https://reactjs.org/)
- [Ant Design](https://ant.design/)
- [Framer Motion](https://www.framer.com/motion/)
- [Vite](https://vitejs.dev/)

---

⭐ 如果这个项目对你有帮助，请给个 Star 支持一下！
