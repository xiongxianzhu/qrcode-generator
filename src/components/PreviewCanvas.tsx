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

        // Generate QR code
        QRCode.toCanvas(canvas, config.text, {
            width: config.size,
            margin: config.margin,
            color: {
                dark: config.useGradient ? config.gradientColor : config.fgColor,
                light: config.bgColor,
            },
            errorCorrectionLevel: config.ecc,
        }, async (error) => {
            if (error) {
                console.error(error);
                return;
            }

            // Apply rounded corners if needed
            if (config.isRounded) {
                const tempCanvas = document.createElement('canvas');
                tempCanvas.width = config.size;
                tempCanvas.height = config.size;
                const tempCtx = tempCanvas.getContext('2d');
                if (tempCtx) {
                    // Draw rounded rectangle
                    const radius = config.size * 0.05; // 5% radius
                    tempCtx.beginPath();
                    tempCtx.roundRect(0, 0, config.size, config.size, [radius, radius, radius, radius]);
                    tempCtx.clip();
                    tempCtx.drawImage(canvas, 0, 0);

                    // Clear and redraw with rounded corners
                    ctx.clearRect(0, 0, config.size, config.size);
                    ctx.drawImage(tempCanvas, 0, 0);
                }
            }

            // Draw logo if provided
            if (config.logoUrl) {
                const img = new Image();
                img.onload = () => {
                    const logoSize = config.size * config.logoSize;
                    const logoX = (config.size - logoSize) / 2;
                    const logoY = (config.size - logoSize) / 2;

                    // Draw white background for logo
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
    }, [config, ref]);

    return (
        <Card className="p-8 border-none bg-transparent shadow-none flex flex-col items-center justify-center min-h-[500px] relative overflow-hidden group">
            <div className="relative z-10">
                <div className="relative bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-2xl border border-border/10 p-4">
                    <div className="aspect-square w-full max-w-sm mx-auto">
                        <canvas
                            ref={canvasRef}
                            className={`w-full h-full object-contain ${config.isRounded ? 'rounded-lg' : 'rounded-none'}`}
                            style={{
                                imageRendering: 'crisp-edges',
                                width: '100%',
                                height: '100%',
                                maxWidth: '100%',
                                maxHeight: '100%'
                            }}
                        />
                    </div>
                </div>
            </div>

            <p className="mt-8 text-sm text-muted-foreground text-center max-w-xs z-10">
                {t('preview.hint', 'High quality vector output ready for download')}
            </p>
        </Card>
    );
});

PreviewCanvas.displayName = 'PreviewCanvas';
