# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目概述

这是一个基于 React 19 + TypeScript + Vite 构建的现代化二维码生成器，具有以下特点：
- 支持多种自定义选项（颜色、Logo、渐变等）
- 完整的中英文国际化支持
- 现代化的 UI 组件库（shadcn/ui + Radix UI）
- 响应式设计，支持移动端和桌面端
- 多种导出格式（PNG、SVG）和剪贴板复制

## Available Commands

```bash
# Install dependencies
npm install

# Start development server (default port: 5173)
npm run dev

# Build production version
npm run build

# Run code linting
npm run lint

# Preview production build
npm run preview
```

## Project Architecture

### 技术栈
- **Frontend**: React 19 + TypeScript + Vite
- **Styling**: Tailwind CSS + shadcn/ui + Radix UI
- **QR Generation**: qrcode library (Canvas-based)
- **Routing**: React Router v7
- **Internationalization**: i18next + react-i18next
- **Icons**: Lucide React
- **Build Tools**: Vite + ESLint + TypeScript

### Component Hierarchy and Relationships

```
App.tsx (Root with routing)
├── src/components/
│   ├── Navbar.tsx (Top navigation)
│   ├── Footer.tsx (Page footer)
│   ├── ConfigPanel.tsx (Left panel - QR settings)
│   ├── PreviewCanvas.tsx (Right panel - QR display)
│   ├── ExportButtons.tsx (Export controls)
│   ├── ThemeSelector.tsx (Theme switcher)
│   ├── LangToggle.tsx (Language switcher)
│   └── ui/ (shadcn/ui components)
│       ├── button.tsx
│       ├── input.tsx
│       ├── slider.tsx
│       ├── card.tsx
│       ├── label.tsx
│       └── switch.tsx
├── src/pages/
│   ├── Home.tsx (Main QR generator page)
│   └── About.tsx (About page)
├── src/hooks/
│   ├── useQRCode.ts (QR configuration state)
│   └── useTheme.ts (Theme management)
└── src/i18n/
    ├── index.ts (i18next setup)
    ├── zh.json (Chinese translations)
    └── en.json (English translations)
```

### Data Flow

1. **useQRCode Hook** 管理二维码配置状态
2. **ConfigPanel** 接收配置和更新回调
3. **PreviewCanvas** 接收配置并渲染二维码
4. **ExportButtons** 访问 canvas ref 进行导出操作
5. **useTheme Hook** 管理主题状态和 localStorage 持久化
6. **i18next** 处理语言切换和翻译

### Hook Usage and State Management

- **useQRCode.ts**: 集中式二维码配置管理
- **useTheme.ts**: 主题状态（亮色/暗色）与 localStorage 持久化
- **useTranslation()**: i18next 国际化 hook

## Key Files and Their Purpose

### Configuration Files

- **vite.config.ts**: Vite 构建配置，集成 Tailwind CSS 和 autoprefixer
- **tsconfig.json**: 根 TypeScript 配置，引用应用和节点配置
- **tsconfig.app.json**: 应用代码配置，启用严格模式和 React JSX
- **tsconfig.node.json**: 构建工具配置
- **eslint.config.js**: ESLint 配置，支持 React、TypeScript 和现代 JavaScript

### Hook Files

- **src/hooks/useQRCode.ts**: 管理二维码配置状态，包括文本、尺寸、颜色、Logo 和样式
- **src/hooks/useTheme.ts**: 处理主题切换、系统偏好检测和 localStorage 持久化

### Component Files

- **src/components/ConfigPanel.tsx**: 左侧配置面板，提供二维码配置选项（文本、颜色、Logo 上传等）
- **src/components/PreviewCanvas.tsx**: 基于 Canvas 的二维码渲染器，支持 Logo 嵌入和渐变效果
- **src/components/ExportButtons.tsx**: 导出功能，支持 PNG/SVG 下载和剪贴板复制
- **src/components/Navbar.tsx**: 顶部导航栏，支持响应式移动端菜单
- **src/components/ThemeSelector.tsx**: 主题选择器（多个预设主题）
- **src/components/LangToggle.tsx**: 语言切换器（中英文）
- **src/components/Footer.tsx**: 页面底部组件

### UI 组件 (shadcn/ui)

- **src/components/ui/**: 基于 Radix UI 和 Tailwind CSS 的可复用组件库
- **button.tsx**: 可自定义按钮组件，支持多种变体
- **slider.tsx**: 滑块组件，用于尺寸和边距调整
- **card.tsx**: 卡片容器组件
- **switch.tsx**: 开关组件，用于布尔值选项
- **label.tsx**: 标签组件
- **input.tsx**: 输入框组件

### Internationalization Files

- **src/i18n/index.ts**: i18next 初始化，支持浏览器语言检测
- **src/i18n/zh.json**: 中文翻译文件
- **src/i18n/en.json**: 英文翻译文件

## QR Code Generation System

### useQRCode Hook State Management

Hook 管理完整的配置对象：

```typescript
interface QRCodeConfig {
    text: string;              // 二维码内容
    size: number;              // Canvas 尺寸 (默认 1024px)
    ecc: 'L' | 'M' | 'Q' | 'H'; // 纠错等级
    fgColor: string;           // 前景色
    bgColor: string;           // 背景色
    margin: number;            // 二维码边距
    isRounded: boolean;        // 圆角样式
    logoUrl: string | null;    // Logo URL (base64)
    logoSize: number;          // Logo 尺寸比例
    useGradient: boolean;      // 启用渐变色
    gradientColor: string;     // 渐变颜色
}
```

**核心功能:**
- `updateConfig(key, value)`: 更新特定配置属性
- `handleLogoUpload(file)`: 将上传的 Logo 转换为 base64
- `removeLogo()`: 移除嵌入的 Logo

### Canvas-Based Rendering in PreviewCanvas

**渲染流程:**
1. 使用 `qrcode.toCanvas()` 在 HTML5 canvas 上生成基础二维码
2. 如果启用圆角，使用临时 canvas 和裁剪应用圆角效果
3. 如果提供 Logo，嵌入带白色背景覆盖层的 Logo
4. 支持渐变色和自定义配色方案

**技术实现:**
- 使用 `forwardRef` 允许父组件访问 canvas 元素
- 实现 Logo 嵌入的异步图片加载
- 处理 canvas 尺寸调整和响应式显示

### Logo Embedding Process

1. Logo 通过 ConfigPanel 中的文件输入上传
2. 使用 FileReader API 转换为 base64 字符串
3. 存储在 QRCodeConfig.logoUrl 中
4. 在 PreviewCanvas 中渲染，添加白色背景以确保可见性
5. Logo 尺寸由二维码尺寸的百分比决定（默认 20%）

### Color Customization and Gradients

- **前景色**: 二维码模块颜色
- **背景色**: Canvas 背景
- **渐变模式**: 用渐变色替换纯前景色
- **颜色格式**: 十六进制字符串 (#000000, #ffffff)

## Theme and Internationalization

### Theme Management with useTheme Hook

**功能:**
- 支持亮色和暗色主题
- 自动系统偏好检测 (`prefers-color-scheme`)
- localStorage 用户偏好持久化
- Tailwind CSS 暗色模式集成

**实现:**
```typescript
const [theme, setTheme] = useState<'light' | 'dark' | 'midnight' | 'cyberpunk' | 'ocean' | 'sunset' | 'aurora' | 'forest'>(() => {
    // 1. 检查 localStorage 保存的主题
    // 2. 回退到系统偏好
    // 3. 默认为 'light' 主题
});
```

### i18next Setup for Chinese/English

**配置:**
- 语言: 中文 (zh) 和英文 (en)
- 启用浏览器语言检测
- 回退语言: 英文
- 支持嵌套翻译键

**语言文件结构:**
```json
{
    "app": { "title": "...", "description": "..." },
    "nav": { "generator": "...", "about": "..." },
    "config": { "configuration": "...", "text": "..." },
    "theme": { "colorTheme": "...", "midnight": "..." },
    "export": { "title": "...", "downloadPng": "..." }
}
```

**语言切换逻辑:**
```typescript
const newLang = i18n.language.startsWith('zh') ? 'en' : 'zh';
i18n.changeLanguage(newLang);
```

### Local Storage Persistence

- **主题**: 存储用户的主题偏好
- **键**: `'theme'`，值为主题名称
- **自动同步**: 更改时同步更新 DOM 类和存储

## Export Functionality

### PNG Export Options

**标准 PNG:**
- 创建带背景色的 canvas
- 使用 `toBlob()` 进行内存高效导出
- 下载时带时间戳文件名

**透明 PNG:**
- 跳过背景色填充
- 保持透明背景
- 适用于叠加应用

### SVG Export Process

1. 将 canvas 转换为 PNG data URL
2. 创建带嵌入图片的 SVG 元素
3. 使用 `XMLSerializer` 序列化 SVG 标记
4. 下载为 .svg 文件，带时间戳

### Clipboard Copy Implementation

**现代浏览器 API:**
- 使用 `navigator.clipboard.write()` 和 ClipboardItem
- 支持 image/png MIME 类型
- 成功时提供视觉反馈（对勾图标）

**错误处理:**
- 控制台错误记录用于调试
- 剪贴板 API 不可用时的优雅降级

**技术细节:**
```typescript
await navigator.clipboard.write([
    new ClipboardItem({ 'image/png': blob })
]);
```

### Export File Naming

- **模式**: `{filename}_{timestamp}.{extension}`
- **默认文件名**: 'qrcode'
- **时间戳**: Unix 时间戳确保唯一性
- **扩展名**: .png, .svg

## Development Guidelines

### Adding New QR Code Features

1. **配置**: 在 `useQRCode.ts` 中扩展 `QRCodeConfig` 接口
2. **UI 控制**: 在 `ConfigPanel.tsx` 中添加表单控件
3. **渲染**: 更新 `PreviewCanvas.tsx` 渲染逻辑
4. **导出**: 考虑对导出功能的影响

### Adding New Languages

1. **语言文件**: 在 `src/i18n/` 中创建新的 JSON 文件
2. **i18n 配置**: 在 `src/i18n/index.ts` 中注册语言
3. **语言切换**: 更新 `LangToggle.tsx` 选项
4. **检测**: 确保浏览器语言检测正常工作

### UI Component Development (shadcn/ui)

- **组件位置**: `src/components/ui/`
- **基于**: Radix UI primitives + Tailwind CSS
- **变体系统**: 使用 class-variance-authority (cva)
- **工具函数**: `cn()` 用于 className 合并
- **类型安全**: 完整的 TypeScript 支持

### Performance Considerations

- **Canvas 渲染**: 使用 `useEffect` 防止不必要的重新渲染
- **大尺寸二维码**: 导出使用内存高效的 blob 处理
- **Logo 上传**: FileReader API 进行异步图片处理
- **主题切换**: 无需重新渲染的即时 DOM 更新

### Browser Compatibility

- **现代 API**: Canvas 2D, Clipboard API, FileReader
- **回退支持**: 控制台错误处理
- **自动前缀**: 通过 PostCSS 实现 CSS 兼容性
- **TypeScript**: 所有组件的类型安全

### Testing Workflow

1. `npm run dev` - 启动带热重载的开发服务器
2. `npm run lint` - 运行 ESLint 进行代码质量检查
3. `npm run build` - 生产构建验证
4. `npm run preview` - 本地测试生产构建

### Code Style

- **TypeScript**: 启用严格模式，完整类型注解
- **React**: 函数组件 + Hooks 模式
- **CSS**: Tailwind CSS 类名，响应式设计
- **组件**: 可复用、组合式、类型安全