import { useState } from 'react';

export interface QRCodeConfig {
    text: string;
    size: number;
    ecc: 'L' | 'M' | 'Q' | 'H';
    fgColor: string;
    bgColor: string;
    margin: number;
    isRounded: boolean;
    logoUrl: string | null;
    logoSize: number;
    useGradient: boolean;
    gradientColor: string;
}

const DEFAULT_CONFIG: QRCodeConfig = {
    text: 'https://example.com',
    size: 1024,
    ecc: 'M',
    fgColor: '#000000',
    bgColor: '#ffffff',
    margin: 2,
    isRounded: false,
    logoUrl: null,
    logoSize: 0.2,
    useGradient: false,
    gradientColor: '#2563eb', // blue-600
};

export function useQRCode() {
    const [config, setConfig] = useState<QRCodeConfig>(DEFAULT_CONFIG);

    const updateConfig = (key: keyof QRCodeConfig, value: QRCodeConfig[keyof QRCodeConfig]) => {
        setConfig((prev) => ({ ...prev, [key]: value }));
    };

    const handleLogoUpload = (file: File) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            if (e.target?.result) {
                setConfig((prev) => ({
                    ...prev,
                    logoUrl: e.target!.result as string,
                    ecc: 'H', // Auto-set to High error correction for logos
                }));
            }
        };
        reader.readAsDataURL(file);
    };

    const removeLogo = () => {
        updateConfig('logoUrl', null);
    };

    const randomizeConfig = () => {
        const getRandomColor = () => {
            const letters = '0123456789ABCDEF';
            let color = '#';
            for (let i = 0; i < 6; i++) {
                color += letters[Math.floor(Math.random() * 16)];
            }
            return color;
        };



        setConfig((prev) => ({
            ...prev,
            fgColor: getRandomColor(),
            bgColor: '#ffffff', // Keep background white for better scannability usually, or use getRandomLightColor()
            useGradient: Math.random() > 0.5,
            gradientColor: getRandomColor(),
            isRounded: Math.random() > 0.5,
            ecc: ['M', 'Q', 'H'][Math.floor(Math.random() * 3)] as 'M' | 'Q' | 'H',
        }));
    };

    return {
        config,
        updateConfig,
        handleLogoUpload,
        removeLogo,
        randomizeConfig,
    };
}
