# 🔲 QR Code Generator

A modern QR code generator web application built with React 19 + TypeScript + Vite + Tailwind CSS. Support custom styles, Logo embedding, theme switching, and internationalization.

## ✨ Features

### 🎯 Core Features
- **Real-time QR Generation** - Generate QR codes instantly by entering text or URLs
- **Logo Embedding** - Upload custom logos and adjust size
- **Color Customization** - Foreground and background colors with gradient support
- **Rounded Style** - Choose between rounded or square QR code styles
- **Multiple Export Formats** - PNG (with transparent background), SVG, clipboard copy

### 🌈 User Experience
- **🌙 Dark Mode** - Complete dark/light theme switching
- **🌍 Internationalization** - Bilingual interface in English and Chinese
- **📱 Responsive Design** - Perfect adaptation for desktop and mobile
- **⚡ High Performance** - Real-time rendering based on Canvas

### 🛠️ Technical Features
- **React 19** - Using the latest React features
- **TypeScript** - Complete type safety
- **Tailwind CSS v4** - Modern styling system
- **Vite** - Fast development and build tool
- **i18next** - Professional internationalization solution

## 🚀 Quick Start

### Prerequisites
- Node.js >= 18.0.0
- npm or yarn

### Install Dependencies
```bash
npm install
```

### Development Mode
```bash
npm run dev
```

### Build Production Version
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Code Linting
```bash
npm run lint
```

## 📁 Project Structure

```
src/
├── components/           # React Components
│   ├── Navbar.tsx       # Top navigation bar
│   ├── Footer.tsx       # Footer information bar
│   ├── ThemeToggle.tsx  # Theme switcher component
│   ├── LangToggle.tsx   # Language switcher component
│   ├── ConfigPanel.tsx  # Configuration panel
│   ├── PreviewCanvas.tsx # QR code preview
│   └── ExportButtons.tsx # Export functionality
├── hooks/              # Custom Hooks
│   ├── useTheme.ts     # Theme management
│   └── useQRCode.ts    # QR code generation logic
├── i18n/              # Internationalization config
│   ├── index.ts        # i18next configuration
│   ├── zh.json         # Chinese translation
│   └── en.json         # English translation
├── pages/             # Page components
│   ├── Home.tsx        # Main page
│   └── About.tsx       # About page
├── App.tsx            # Main app component
├── main.tsx           # Application entry point
└── index.css          # Global styles
```

## 🎯 Usage Guide

### 1. Basic Usage
1. Enter text or URL in the "Content" input field
2. The QR code will be generated in real-time and displayed in the preview area
3. Adjust QR code size, margin, and other parameters as needed

### 2. Custom Styles
- **Color Settings**: Click color pickers to customize foreground and background colors
- **Gradient Effect**: Enable gradient color options
- **Rounded Style**: Toggle between rounded and square styles

### 3. Logo Embedding
1. Click the "Upload Logo" button
2. Select image file (supports PNG, JPG, etc.)
3. Adjust logo size with the slider
4. Logo will be automatically embedded in the center of the QR code

### 4. Export QR Code
- **Download PNG**: Standard PNG image
- **Download PNG (Transparent)**: PNG image with transparent background
- **Download SVG**: Vector format for lossless scaling
- **Copy to Clipboard**: Direct image copy to clipboard

### 5. Theme and Language
- Click the top-right icon to switch between dark/light themes
- Click language button to switch between Chinese/English interface
- Settings are automatically saved to local storage

## 🛠️ Development Guide

### Tech Stack
- **Frontend Framework**: React 19
- **Development Language**: TypeScript
- **Build Tool**: Vite
- **Styling System**: Tailwind CSS v4
- **UI Icons**: Lucide React
- **QR Code Library**: qrcode.js
- **Internationalization**: i18next + react-i18next
- **Routing**: React Router DOM

### Customization

#### Adding New Language Support
1. Add new language files in `src/i18n/` directory
2. Update `src/i18n/index.ts` configuration
3. Add language options in `LangToggle.tsx`

#### Custom Themes
Theme configuration is managed in `src/hooks/useTheme.ts`. You can extend color schemes by modifying the Tailwind configuration.

#### Extending Export Functionality
Export logic is in `src/components/ExportButtons.tsx`, you can add more format support.

## 🔧 Configuration

### Vite Configuration
Project uses Tailwind CSS v4, configured in `vite.config.ts`:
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

### TypeScript Configuration
Strict mode is enabled to ensure type safety:
- `tsconfig.json` - TypeScript compilation configuration
- `tsconfig.app.json` - Application code configuration
- `tsconfig.node.json` - Node.js environment configuration

## 📱 Browser Compatibility

- Chrome >= 87
- Firefox >= 78
- Safari >= 14
- Edge >= 88

Supports all modern browser features, including:
- Canvas 2D API
- File API
- Clipboard API
- CSS Custom Properties

## 🤝 Contributing

1. Fork this repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit changes: `git commit -am 'Add new feature'`
4. Push the branch: `git push origin feature/new-feature`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- [React](https://react.dev/) - UI Framework
- [Vite](https://vite.dev/) - Build Tool
- [Tailwind CSS](https://tailwindcss.com/) - CSS Framework
- [Lucide](https://lucide.dev/) - Icon Library
- [qrcode.js](https://github.com/soldair/node-qrcode) - QR Code Generation Library

---

**Enjoy using the QR Code Generator!** 🎉