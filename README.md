# 🔲 二维码生成器 | QR Code Generator

一个基于 React 19 + TypeScript + Vite + Tailwind CSS 的现代化二维码生成器 Web 应用，支持自定义样式、Logo 嵌入、主题切换和国际化。

## ✨ 功能特性

### 🎯 核心功能
- **实时二维码生成** - 输入文本或 URL 即时生成二维码
- **Logo 嵌入** - 支持上传自定义 Logo 并调整大小
- **颜色自定义** - 前景色、背景色，支持渐变色
- **圆角风格** - 可选择圆角二维码样式
- **多种导出格式** - PNG（支持透明背景）、SVG、复制到剪贴板

### 🌈 用户体验
- **🌙 Dark Mode** - 完整的深色/浅色主题切换
- **🌍 国际化** - 中文/英文双语界面
- **📱 响应式设计** - 完美适配桌面端和移动端
- **⚡ 高性能** - 基于 Canvas 的实时渲染

### 🛠️ 技术特性
- **React 19** - 使用最新的 React 特性
- **TypeScript** - 完整的类型安全
- **Tailwind CSS v4** - 现代化的样式系统
- **Vite** - 快速的开发构建工具
- **i18next** - 专业的国际化解决方案

## 🚀 快速开始

### 环境要求
- Node.js >= 18.0.0
- npm 或 yarn

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```

### 构建生产版本
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

### 代码检查
```bash
npm run lint
```

## 📁 项目结构

```
src/
├── components/           # React 组件
│   ├── Navbar.tsx       # 顶部导航栏
│   ├── Footer.tsx       # 底部信息栏
│   ├── ThemeToggle.tsx  # 主题切换组件
│   ├── LangToggle.tsx   # 语言切换组件
│   ├── ConfigPanel.tsx  # 配置面板
│   ├── PreviewCanvas.tsx # 二维码预览
│   └── ExportButtons.tsx # 导出功能
├── hooks/              # 自定义 Hooks
│   ├── useTheme.ts     # 主题管理
│   └── useQRCode.ts    # 二维码生成逻辑
├── i18n/              # 国际化配置
│   ├── index.ts        # i18next 配置
│   ├── zh.json         # 中文翻译
│   └── en.json         # 英文翻译
├── pages/             # 页面组件
│   ├── Home.tsx        # 主页面
│   └── About.tsx       # 关于页面
├── App.tsx            # 主应用组件
├── main.tsx           # 应用入口
└── index.css          # 全局样式
```

## 🎯 使用指南

### 1. 基本使用
1. 在"内容"输入框中输入文本或 URL
2. 二维码会实时生成并显示在右侧预览区
3. 可以调整二维码尺寸、边距等参数

### 2. 自定义样式
- **颜色设置**：点击颜色选择器自定义前景色和背景色
- **渐变效果**：启用渐变色选项
- **圆角风格**：切换圆角/直角样式

### 3. Logo 嵌入
1. 点击"上传 Logo"按钮
2. 选择图片文件（支持 PNG、JPG 等格式）
3. 调整 Logo 大小滑块
4. Logo 会自动嵌入到二维码中心

### 4. 导出二维码
- **下载 PNG**：标准 PNG 图片
- **下载 PNG (透明)**：透明背景的 PNG 图片
- **下载 SVG**：矢量图格式，可无损缩放
- **复制到剪贴板**：直接复制图片到剪贴板

### 5. 主题和语言
- 点击右上角图标切换深色/浅色主题
- 点击语言按钮切换中文/英文界面
- 设置会自动保存到本地存储

## 🛠️ 开发指南

### 技术栈
- **前端框架**：React 19
- **开发语言**：TypeScript
- **构建工具**：Vite
- **样式系统**：Tailwind CSS v4
- **UI 图标**：Lucide React
- **二维码库**：qrcode.js
- **国际化**：i18next + react-i18next
- **路由**：React Router DOM

### 自定义配置

#### 添加新的语言支持
1. 在 `src/i18n/` 目录下添加新的语言文件
2. 更新 `src/i18n/index.ts` 配置
3. 在 `LangToggle.tsx` 中添加语言选项

#### 自定义主题
主题配置在 `src/hooks/useTheme.ts` 中管理，可以通过修改 Tailwind 配置来扩展颜色方案。

#### 扩展导出功能
导出逻辑在 `src/components/ExportButtons.tsx` 中，可以添加更多格式支持。

## 🔧 配置说明

### Vite 配置
项目使用 Tailwind CSS v4，配置在 `vite.config.ts` 中：
```typescript
export default defineConfig({
  plugins: [react()],
  css: {
    postcss: {
      plugins: [tailwindcss, autoprefixer],
    },
  },
})
```

### TypeScript 配置
严格模式已启用，确保类型安全：
- `tsconfig.json` - TypeScript 编译配置
- `tsconfig.app.json` - 应用代码配置
- `tsconfig.node.json` - Node.js 环境配置

## 📱 浏览器兼容性

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

支持现代浏览器的所有特性，包括：
- Canvas 2D API
- File API
- Clipboard API
- CSS 自定义属性

## 🤝 贡献指南

1. Fork 本仓库
2. 创建功能分支：`git checkout -b feature/new-feature`
3. 提交更改：`git commit -am 'Add new feature'`
4. 推送分支：`git push origin feature/new-feature`
5. 提交 Pull Request

## 📄 许可证

本项目采用 MIT 许可证。

## 🙏 致谢

- [React](https://react.dev/) - UI 框架
- [Vite](https://vite.dev/) - 构建工具
- [Tailwind CSS](https://tailwindcss.com/) - CSS 框架
- [Lucide](https://lucide.dev/) - 图标库
- [qrcode.js](https://github.com/soldair/node-qrcode) - 二维码生成库

---

**享受使用二维码生成器！** 🎉