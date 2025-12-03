import React, { useRef } from 'react';
import { ConfigPanel } from '../components/ConfigPanel';
import { PreviewCanvas } from '../components/PreviewCanvas';
import { ExportButtons } from '../components/ExportButtons';
import { useQRCode } from '../hooks/useQRCode';

export const Home: React.FC = () => {
    const { config, updateConfig, handleLogoUpload, removeLogo, randomizeConfig } = useQRCode();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    return (
        <div className="min-h-[calc(100vh-4rem)] bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 lg:gap-8">
                    {/* Left Column: Configuration */}
                    <div className="xl:col-span-4 space-y-6">
                        <ConfigPanel
                            config={config}
                            onChange={updateConfig}
                            onLogoUpload={handleLogoUpload}
                            onLogoRemove={removeLogo}
                            onRandomize={randomizeConfig}
                        />
                    </div>

                    {/* Right Column: Preview & Export */}
                    <div className="xl:col-span-8 flex flex-col gap-6 sticky top-24 self-start">
                        <div className="flat-card p-8 flex items-center justify-center bg-gray-50/50 dark:bg-gray-800/30 backdrop-blur-sm min-h-[400px]">
                            <PreviewCanvas ref={canvasRef} config={config} />
                        </div>
                        <ExportButtons canvasRef={canvasRef as React.RefObject<HTMLCanvasElement>} config={config} />
                    </div>
                </div>
            </div>
        </div>
    );
};
