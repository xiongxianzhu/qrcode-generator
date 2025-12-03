import { forwardRef, useRef, useEffect } from 'react';
import QRCode from 'qrcode';
import { useTranslation } from 'react-i18next';
import type { QRCodeConfig } from '../hooks/useQRCode';
import { Card } from './ui/card';

interface PreviewCanvasProps {
    config: QRCodeConfig;
}

export const PreviewCanvas = forwardRef<HTMLCanvasElement, PreviewCanvasProps>(({ config }, ref) => {
    const { t } = useTranslation();
    const canvasRef = useRef<HTMLCanvasElement>(null);



    // Generate QR code as image for better control
    useEffect(() => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        canvas.width = config.size;
        canvas.height = config.size;

        // Create a temporary canvas for QR code generation
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = config.size;
        tempCanvas.height = config.size;
        const tempCtx = tempCanvas.getContext('2d');
        if (!tempCtx) return;

        // Generate QR code on temporary canvas first
        QRCode.toCanvas(tempCanvas, config.text, {
            width: config.size,
            margin: config.margin,
            color: {
                dark: config.fgColor, // Always use original foreground color
                light: config.bgColor,
            },
            errorCorrectionLevel: config.ecc,
        }, async (error) => {
            if (error) {
                console.error(error);
                return;
            }

            // First, clear the main canvas
            ctx.clearRect(0, 0, config.size, config.size);

            // Apply gradient effect if enabled
            if (config.useGradient) {
                // Get image data from temporary canvas
                const imageData = tempCtx.getImageData(0, 0, config.size, config.size);
                const data = imageData.data;

                // Parse colors
                const color1 = hexToRgb(config.fgColor);
                const color2 = hexToRgb(config.gradientColor);

                if (color1 && color2) {
                    // Apply gradient to each pixel
                    for (let i = 0; i < data.length; i += 4) {
                        // Only modify non-background pixels (not transparent or background)
                        if (data[i + 3] > 0 && !isBackgroundColor(data[i], data[i + 1], data[i + 2], config.bgColor)) {
                            // Calculate gradient based on position
                            const x = (i / 4) % config.size;
                            const gradientPosition = x / config.size;

                            // Interpolate between colors
                            data[i] = Math.round(color1.r * (1 - gradientPosition) + color2.r * gradientPosition);     // Red
                            data[i + 1] = Math.round(color1.g * (1 - gradientPosition) + color2.g * gradientPosition); // Green
                            data[i + 2] = Math.round(color1.b * (1 - gradientPosition) + color2.b * gradientPosition); // Blue
                        }
                    }

                    // Put the modified image data back
                    tempCtx.putImageData(imageData, 0, 0);
                }
            }

            // Draw the QR code (with or without gradient) to main canvas
            ctx.drawImage(tempCanvas, 0, 0);

            // Apply rounded corners if needed
            if (config.isRounded) {
                const roundedCanvas = document.createElement('canvas');
                roundedCanvas.width = config.size;
                roundedCanvas.height = config.size;
                const roundedCtx = roundedCanvas.getContext('2d');
                if (roundedCtx) {
                    // Draw rounded rectangle
                    const radius = config.size * 0.05; // 5% radius
                    roundedCtx.beginPath();
                    roundedCtx.roundRect(0, 0, config.size, config.size, [radius, radius, radius, radius]);
                    roundedCtx.clip();
                    roundedCtx.drawImage(canvas, 0, 0);

                    // Clear and redraw with rounded corners
                    ctx.clearRect(0, 0, config.size, config.size);
                    ctx.drawImage(roundedCanvas, 0, 0);
                }
            }

            // Draw logo if provided
            if (config.logoUrl) {
                const img = new Image();
                img.onload = () => {
                    const logoSize = config.size * config.logoSize;
                    const logoX = (config.size - logoSize) / 2;
                    const logoY = (config.size - logoSize) / 2;

                    // Draw white background for logo (not affected by gradient)
                    ctx.fillStyle = 'white';
                    ctx.fillRect(logoX - 10, logoY - 10, logoSize + 20, logoSize + 20);

                    // Draw logo
                    ctx.drawImage(img, logoX, logoY, logoSize, logoSize);
                };
                img.src = config.logoUrl;
            }

            // Forward ref if needed
            if (ref) {
                if (typeof ref === 'function') {
                    ref(canvas);
                } else {
                    ref.current = canvas;
                }
            }
        });

        // Helper functions
        function hexToRgb(hex: string): { r: number; g: number; b: number } | null {
            const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
            return result ? {
                r: parseInt(result[1], 16),
                g: parseInt(result[2], 16),
                b: parseInt(result[3], 16)
            } : null;
        }

        function isBackgroundColor(r: number, g: number, b: number, bgColor: string): boolean {
            const bg = hexToRgb(bgColor);
            if (!bg) return false;

            // Allow some tolerance for color matching
            const tolerance = 10;
            return Math.abs(r - bg.r) <= tolerance &&
                Math.abs(g - bg.g) <= tolerance &&
                Math.abs(b - bg.b) <= tolerance;
        }
    }, [config.text, config.size, config.margin, config.fgColor, config.bgColor, config.ecc, config.isRounded, config.logoUrl, config.logoSize, config.useGradient, config.gradientColor, ref]); // Explicit dependencies for better re-render control

    return (
        <Card className="w-full p-8 border-none bg-transparent shadow-none flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden group">
            {/* 背景装饰 */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />
            <div className="absolute top-0 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-3xl opacity-30 group-hover:opacity-50 transition-opacity duration-500" />
            <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />

            <div className="relative z-10 flex flex-col items-center">
                {/* 二维码容器 */}
                <div className="relative group/canvas">
                    {/* 发光效果 */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl blur-xl opacity-0 group-hover/canvas:opacity-75 transition-all duration-500" />

                    {/* 主容器 */}
                    <div className="relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-2xl border border-border/20 p-6 backdrop-blur-sm bg-opacity-95 dark:bg-opacity-90 transform transition-all duration-300 hover:scale-[1.02] hover:shadow-3xl">
                        <div className="aspect-square w-full max-w-md mx-auto">
                            <canvas
                                ref={canvasRef}
                                className={`w-full h-full object-contain transition-all duration-300 ${config.isRounded ? 'rounded-xl' : 'rounded-lg'}`}
                                style={{
                                    imageRendering: 'crisp-edges',
                                    width: '100%',
                                    height: '100%',
                                    maxWidth: '100%',
                                    maxHeight: '100%',
                                    filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))'
                                }}
                            />
                        </div>

                        {/* 装饰边框 */}
                        <div className="absolute inset-0 rounded-2xl border border-gradient-to-r from-primary/20 to-secondary/20 pointer-events-none" />
                    </div>
                </div>

                {/* 状态信息 */}
                <div className="mt-8 text-center space-y-2 max-w-md z-10">
                    <p className="text-sm text-muted-foreground">
                        {t('preview.hint', 'High quality vector output ready for download')}
                    </p>

                    {/* 配置信息 */}
                    <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground/70">
                        <span className="px-2 py-1 bg-background/50 rounded-md border border-border/30">
                            {config.size}×{config.size}px
                        </span>
                        <span className="px-2 py-1 bg-background/50 rounded-md border border-border/30">
                            ECC: {config.ecc}
                        </span>
                        {config.logoUrl && (
                            <span className="px-2 py-1 bg-background/50 rounded-md border border-border/30">
                                Logo: {Math.round(config.logoSize * 100)}%
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </Card>
    );
});

PreviewCanvas.displayName = 'PreviewCanvas';
