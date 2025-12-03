import React from 'react';
import { useTranslation } from 'react-i18next';
import { Download, Copy, Check, FileImage, FileCode } from 'lucide-react';
import type { QRCodeConfig } from '../hooks/useQRCode';

interface ExportButtonsProps {
    canvasRef: React.RefObject<HTMLCanvasElement>;
    config?: QRCodeConfig;
    filename?: string;
}

export const ExportButtons: React.FC<ExportButtonsProps> = ({
    canvasRef,
    config,
    filename = 'qrcode'
}) => {
    const { t } = useTranslation();
    const [copied, setCopied] = React.useState(false);

    const downloadPng = (transparent = false) => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;

        // Create a new canvas for export
        const exportCanvas = document.createElement('canvas');
        const exportCtx = exportCanvas.getContext('2d');
        if (!exportCtx) return;

        exportCanvas.width = canvas.width;
        exportCanvas.height = canvas.height;

        // Fill background if not transparent
        if (!transparent && config) {
            exportCtx.fillStyle = config.bgColor;
            exportCtx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
        }

        // Draw the QR code
        exportCtx.drawImage(canvas, 0, 0);

        // Convert to blob and download
        exportCanvas.toBlob((blob) => {
            if (!blob) return;

            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = `${filename}_${Date.now()}.png`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        }, 'image/png');
    };

    const downloadSvg = async () => {
        if (!canvasRef.current) return;

        const canvas = canvasRef.current;

        try {
            // Convert canvas to SVG data URL
            const dataUrl = canvas.toDataURL('image/png');

            // Create SVG element
            const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            svg.setAttribute('width', canvas.width.toString());
            svg.setAttribute('height', canvas.height.toString());
            svg.setAttribute('viewBox', `0 0 ${canvas.width} ${canvas.height}`);

            const image = document.createElementNS('http://www.w3.org/2000/svg', 'image');
            image.setAttribute('href', dataUrl);
            image.setAttribute('width', canvas.width.toString());
            image.setAttribute('height', canvas.height.toString());

            svg.appendChild(image);

            const svgData = new XMLSerializer().serializeToString(svg);
            const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
            const url = URL.createObjectURL(blob);

            const link = document.createElement('a');
            link.href = url;
            link.download = `${filename}_${Date.now()}.svg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            URL.revokeObjectURL(url);
        } catch (error) {
            console.error('Error creating SVG:', error);
        }
    };

    const copyToClipboard = async () => {
        if (!canvasRef.current) return;

        try {
            const canvas = canvasRef.current;

            canvas.toBlob(async (blob) => {
                if (!blob) return;

                try {
                    await navigator.clipboard.write([
                        new ClipboardItem({ 'image/png': blob })
                    ]);
                    setCopied(true);
                    setTimeout(() => setCopied(false), 2000);
                } catch (err) {
                    console.error('Failed to copy to clipboard:', err);
                }
            }, 'image/png');
        } catch (error) {
            console.error('Error copying to clipboard:', error);
        }
    };

    return (
        <div className="flat-card p-6">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Download className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                {t('export.title')}
            </h3>
            <div className="flex flex-wrap gap-4 justify-center sm:justify-start">
                <button
                    onClick={() => downloadPng(false)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-[2px] font-medium flat-button shadow-lg hover:shadow-blue-500/30 transition-all"
                >
                    <FileImage className="w-5 h-5" />
                    {t('export.downloadPng')}
                </button>

                <button
                    onClick={() => downloadPng(true)}
                    className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white rounded-[2px] font-medium flat-button shadow-lg hover:shadow-purple-500/30 transition-all"
                >
                    <FileImage className="w-5 h-5" />
                    {t('export.downloadPngTransparent')}
                </button>

                <button
                    onClick={downloadSvg}
                    className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-[2px] font-medium flat-button shadow-sm transition-all"
                >
                    <FileCode className="w-5 h-5" />
                    {t('export.downloadSvg')}
                </button>

                <button
                    onClick={copyToClipboard}
                    className="flex items-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-200 border border-gray-200 dark:border-gray-700 rounded-[2px] font-medium flat-button shadow-sm transition-all ml-auto sm:ml-0"
                >
                    {copied ? <Check className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
                    {copied ? t('export.copied') : t('export.copy')}
                </button>
            </div>
        </div>
    );
};