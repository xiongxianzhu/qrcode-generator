# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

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

This is a React 19 + TypeScript + Vite QR code generator with internationalization, theme switching, and advanced customization features.

### Component Hierarchy and Relationships

```
App.tsx (Root with routing)
├── Home.tsx (Main QR code generator page)
│   ├── ConfigPanel.tsx (Left panel - settings)
│   ├── PreviewCanvas.tsx (Right panel - QR display)
│   └── ExportButtons.tsx (Export controls)
├── About.tsx (About page)
└── Navigation components:
    ├── Navbar.tsx
    ├── ThemeToggle.tsx
    ├── LangToggle.tsx
    └── Footer.tsx
```

### Data Flow

1. **useQRCode Hook** manages QR configuration state
2. **ConfigPanel** receives config and updateConfig callback
3. **PreviewCanvas** receives config and renders QR code
4. **ExportButtons** accesses canvas ref for export operations
5. **useTheme Hook** manages theme state with localStorage persistence
6. **i18next** handles language switching and translations

### Hook Usage and State Management

- **useQRCode.ts**: Centralized QR code configuration management
- **useTheme.ts**: Theme state (light/dark) with localStorage persistence
- **useTranslation()**: i18next internationalization hook

## Key Files and Their Purpose

### Configuration Files

- **vite.config.ts**: Vite build configuration with Tailwind CSS and autoprefixer
- **tsconfig.json**: Root TypeScript config referencing app and node configs
- **tsconfig.app.json**: Application code configuration with strict mode and React JSX
- **tsconfig.node.json**: Build tools configuration
- **eslint.config.js**: ESLint configuration for React, TypeScript, and modern JavaScript

### Hook Files

- **src/hooks/useQRCode.ts**: Manages QR code configuration state including text, size, colors, logo, and styling
- **src/hooks/useTheme.ts**: Handles theme switching with system preference detection and localStorage persistence

### Component Files

- **src/components/ConfigPanel.tsx**: Left panel with QR code configuration options (text, colors, logo upload, etc.)
- **src/components/PreviewCanvas.tsx**: Canvas-based QR code renderer with logo embedding and gradient support
- **src/components/ExportButtons.tsx**: Export functionality for PNG/SVG download and clipboard copy
- **src/components/Navbar.tsx**: Top navigation with responsive mobile menu
- **src/components/ThemeToggle.tsx**: Dark/light theme switcher
- **src/components/LangToggle.tsx**: Language switcher (Chinese/English)
- **src/components/Footer.tsx**: Page footer component

### Internationalization Files

- **src/i18n/index.ts**: i18next initialization with browser language detection
- **src/i18n/zh.json**: Chinese language translations
- **src/i18n/en.json**: English language translations

## QR Code Generation System

### useQRCode Hook State Management

The hook manages a comprehensive configuration object:

```typescript
interface QRCodeConfig {
    text: string;              // QR code content
    size: number;              // Canvas size (default 1024px)
    ecc: 'L' | 'M' | 'Q' | 'H'; // Error correction level
    fgColor: string;           // Foreground color
    bgColor: string;           // Background color
    margin: number;            // QR code margin
    isRounded: boolean;        // Rounded corner style
    logoUrl: string | null;    // Logo URL (base64)
    logoSize: number;          // Logo size ratio
    useGradient: boolean;      // Enable gradient colors
    gradientColor: string;     // Gradient color
}
```

**Key Functions:**
- `updateConfig(key, value)`: Updates specific configuration properties
- `handleLogoUpload(file)`: Converts uploaded logo to base64
- `removeLogo()`: Removes embedded logo

### Canvas-Based Rendering in PreviewCanvas

**Rendering Process:**
1. Uses `qrcode.toCanvas()` to generate base QR code on HTML5 canvas
2. Applies rounded corners if enabled (using temporary canvas and clipping)
3. Embeds logo with white background overlay if provided
4. Supports gradient colors and custom color schemes

**Technical Implementation:**
- Uses `forwardRef` to allow parent component access to canvas element
- Implements async image loading for logo embedding
- Handles canvas resizing and responsive display

### Logo Embedding Process

1. Logo uploaded through file input in ConfigPanel
2. Converted to base64 string using FileReader API
3. Stored in QRCodeConfig.logoUrl
4. Rendered in PreviewCanvas with white background for visibility
5. Logo size determined by percentage of QR code size (default 20%)

### Color Customization and Gradients

- **Foreground Color**: QR code module color
- **Background Color**: Canvas background
- **Gradient Mode**: Replaces solid foreground with gradient color
- **Color Format**: Hex strings (#000000, #ffffff)

## Theme and Internationalization

### Theme Management with useTheme Hook

**Features:**
- Supports light and dark themes
- Automatic system preference detection (`prefers-color-scheme`)
- localStorage persistence for user preference
- Tailwind CSS dark mode integration

**Implementation:**
```typescript
const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    // 1. Check localStorage saved theme
    // 2. Fall back to system preference
    // 3. Default to 'light' theme
});
```

### i18next Setup for Chinese/English

**Configuration:**
- Languages: Chinese (zh) and English (en)
- Browser language detection enabled
- Fallback language: English
- Route-based language switching

**Language Files:**
- All UI strings externalized to JSON files
- Structured by component/feature for organization
- Supports nested translation keys

**Switching Logic:**
```typescript
const newLang = i18n.language.startsWith('zh') ? 'en' : 'zh';
i18n.changeLanguage(newLang);
```

### Local Storage Persistence

- **Theme**: Stores user's theme preference
- **Key**: `'theme'` with values `'light'` or `'dark'`
- **Auto-sync**: Updates DOM class and storage on change

## Export Functionality

### PNG Export Options

**Standard PNG:**
- Creates canvas with background color
- Uses `toBlob()` for memory-efficient export
- Downloads with timestamp filename

**Transparent PNG:**
- Skips background color filling
- Maintains transparent background
- Ideal for overlay applications

### SVG Export Process

1. Converts canvas to PNG data URL
2. Creates SVG element with embedded image
3. Uses `XMLSerializer` to serialize SVG markup
4. Downloads as .svg file with timestamp

### Clipboard Copy Implementation

**Modern Browser API:**
- Uses `navigator.clipboard.write()` with ClipboardItem
- Supports image/png MIME type
- Provides visual feedback (checkmark) on success

**Fallback Handling:**
- Console error logging for debugging
- Graceful degradation if clipboard API unavailable

**Technical Details:**
```typescript
await navigator.clipboard.write([
    new ClipboardItem({ 'image/png': blob })
]);
```

### Export File Naming

- **Pattern**: `{filename}_{timestamp}.{extension}`
- **Default filename**: 'qrcode'
- **Timestamp**: Unix timestamp for uniqueness
- **Extensions**: .png, .svg

## Development Guidelines

### Adding New QR Code Features

1. **Configuration**: Extend `QRCodeConfig` interface in `useQRCode.ts`
2. **UI Controls**: Add form controls to `ConfigPanel.tsx`
3. **Rendering**: Update `PreviewCanvas.tsx` rendering logic
4. **Export**: Consider impact on export functionality

### Adding New Languages

1. **Language File**: Create new JSON file in `src/i18n/`
2. **i18n Config**: Register language in `src/i18n/index.ts`
3. **Language Toggle**: Update `LangToggle.tsx` options
4. **Detection**: Ensure browser language detection works

### Performance Considerations

- **Canvas Rendering**: Uses `useEffect` to prevent unnecessary re-renders
- **Large QR Codes**: Memory-efficient blob handling for exports
- **Logo Upload**: FileReader API for async image processing
- **Theme Switching**: Immediate DOM updates without re-render

### Browser Compatibility

- **Modern APIs**: Canvas 2D, Clipboard API, FileReader
- **Fallback Support**: Console error handling
- **Autoprefixer**: CSS compatibility via PostCSS
- **TypeScript**: Type safety across all components

### Testing Workflow

1. `npm run dev` - Start development server with hot reload
2. `npm run lint` - Run ESLint for code quality
3. `npm run build` - Production build verification
4. `npm run preview` - Test production build locally