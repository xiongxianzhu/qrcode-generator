import React from 'react';
import { useTranslation } from 'react-i18next';
import { Upload, Palette, Trash2, Image as ImageIcon, Settings2, Type, Move, Layers, Wand2 } from 'lucide-react';
import type { QRCodeConfig } from '../hooks/useQRCode';
import { Card } from './ui/card';
import { Label } from './ui/label';
import { Slider } from './ui/slider';
import { Button } from './ui/button';
import { Switch } from './ui/switch';

interface ConfigPanelProps {
    config: QRCodeConfig;
    onChange: (key: keyof QRCodeConfig, value: QRCodeConfig[keyof QRCodeConfig]) => void;
    onLogoUpload: (file: File) => void;
    onLogoRemove: () => void;
    onRandomize: () => void;
}

export const ConfigPanel: React.FC<ConfigPanelProps> = ({
    config,
    onChange,
    onLogoUpload,
    onLogoRemove,
    onRandomize,
}) => {
    const { t } = useTranslation();

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            onLogoUpload(e.target.files[0]);
        }
    };

    return (
        <Card className="w-full lg:w-96 space-y-8 p-8 border-border/50 bg-card/40 backdrop-blur-xl shadow-xl lg:sticky lg:top-24 h-fit">
            {/* One-Click Generate Button */}
            <Button
                onClick={onRandomize}
                className="w-full h-14 text-lg font-bold text-white shadow-lg hover:shadow-xl transition-all hover:scale-[1.02] bg-gradient-to-r from-[#8b5cf6] to-[#3b82f6] hover:from-[#7c3aed] hover:to-[#2563eb] border-none relative overflow-hidden group mb-6"
            >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <Wand2 className="w-6 h-6 mr-2 animate-pulse" />
                {t('config.randomize')}
            </Button>

            <div className="flex items-center gap-3 pb-4 border-b border-border/50">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                    <Settings2 className="w-5 h-5" />
                </div>
                <h2 className="text-xl font-semibold tracking-tight text-foreground">
                    {t('config.configuration')}
                </h2>
            </div>

            {/* Text Input */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Type className="w-4 h-4" />
                    <Label>{t('config.text')}</Label>
                </div>
                <textarea
                    value={config.text}
                    onChange={(e) => onChange('text', e.target.value)}
                    placeholder={t('config.textPlaceholder')}
                    className="flex min-h-[100px] w-full rounded-lg border border-input bg-background/50 px-4 py-3 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 resize-none transition-all hover:bg-background/80 focus:bg-background"
                />
            </div>

            {/* Size and Margin */}
            <div className="space-y-6">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Move className="w-4 h-4" />
                    <span>{t('config.size')} & {t('config.margin')}</span>
                </div>

                <div className="grid gap-6">
                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <Label className="text-xs font-normal text-muted-foreground">{t('config.size')}</Label>
                            <span className="text-xs font-medium tabular-nums bg-secondary px-2 py-0.5 rounded-md">{config.size}px</span>
                        </div>
                        <Slider
                            min={256}
                            max={2048}
                            step={64}
                            value={[config.size]}
                            onValueChange={(value) => onChange('size', value[0])}
                            className="py-2"
                        />
                    </div>

                    <div className="space-y-3">
                        <div className="flex justify-between items-center">
                            <Label className="text-xs font-normal text-muted-foreground">{t('config.margin')}</Label>
                            <span className="text-xs font-medium tabular-nums bg-secondary px-2 py-0.5 rounded-md">{config.margin}</span>
                        </div>
                        <Slider
                            min={0}
                            max={20}
                            step={1}
                            value={[config.margin]}
                            onValueChange={(value) => onChange('margin', value[0])}
                            className="py-2"
                        />
                    </div>
                </div>
            </div>

            {/* Error Correction */}
            <div className="space-y-4">
                <Label className="text-sm font-medium text-muted-foreground">{t('config.ecc')}</Label>
                <div className="grid grid-cols-4 gap-2 p-1 bg-secondary/50 rounded-lg">
                    {['L', 'M', 'Q', 'H'].map((level) => (
                        <button
                            key={level}
                            onClick={() => onChange('ecc', level as any)}
                            className={`py-1.5 text-xs font-medium rounded-md transition-all duration-200 ${config.ecc === level
                                ? 'bg-background text-foreground shadow-sm'
                                : 'text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {level}
                        </button>
                    ))}
                </div>
            </div>

            {/* Colors */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Palette className="w-4 h-4" />
                    <Label>{t('config.colors')}</Label>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label className="text-xs text-muted-foreground">{t('config.foreground')}</Label>
                        <div className="flex gap-2">
                            <div className="h-10 w-full rounded-lg border border-input overflow-hidden relative cursor-pointer hover:ring-2 hover:ring-ring/20 transition-all">
                                <input
                                    type="color"
                                    value={config.fgColor}
                                    onChange={(e) => onChange('fgColor', e.target.value)}
                                    className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 border-0 cursor-pointer"
                                />
                            </div>
                            {config.useGradient && (
                                <div className="h-10 w-full rounded-lg border border-input overflow-hidden relative cursor-pointer hover:ring-2 hover:ring-ring/20 transition-all">
                                    <input
                                        type="color"
                                        value={config.gradientColor}
                                        onChange={(e) => onChange('gradientColor', e.target.value)}
                                        className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 border-0 cursor-pointer"
                                    />
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label className="text-xs text-muted-foreground">{t('config.background')}</Label>
                        <div className="h-10 w-full rounded-lg border border-input overflow-hidden relative cursor-pointer hover:ring-2 hover:ring-ring/20 transition-all">
                            <input
                                type="color"
                                value={config.bgColor}
                                onChange={(e) => onChange('bgColor', e.target.value)}
                                className="absolute inset-0 w-[150%] h-[150%] -top-1/4 -left-1/4 p-0 border-0 cursor-pointer"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Style Options */}
            <div className="space-y-4">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <Layers className="w-4 h-4" />
                    <Label>{t('config.styleOptions')}</Label>
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-background/30 hover:bg-background/50 transition-all">
                        <Label htmlFor="rounded-mode" className="text-sm font-medium cursor-pointer flex-1">
                            {t('config.rounded')}
                        </Label>
                        <Switch
                            id="rounded-mode"
                            checked={config.isRounded}
                            onCheckedChange={(checked) => onChange('isRounded', checked)}
                        />
                    </div>

                    <div className="flex items-center justify-between p-3 rounded-lg border border-border/50 bg-background/30 hover:bg-background/50 transition-all">
                        <Label htmlFor="gradient-mode" className="text-sm font-medium cursor-pointer flex-1">
                            {t('config.gradient')}
                        </Label>
                        <Switch
                            id="gradient-mode"
                            checked={config.useGradient}
                            onCheckedChange={(checked) => onChange('useGradient', checked)}
                        />
                    </div>
                </div>
            </div>

            {/* Logo Section */}
            <div className="space-y-4 pt-4 border-t border-border/50">
                <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                    <ImageIcon className="w-4 h-4" />
                    <Label>{t('config.logo')}</Label>
                </div>

                {!config.logoUrl ? (
                    <div className="relative border-2 border-dashed border-muted-foreground/25 rounded-xl p-8 hover:border-primary/50 hover:bg-primary/5 transition-all text-center group">
                        <input
                            type="file"
                            accept="image/*"
                            onChange={handleFileChange}
                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="space-y-2 text-muted-foreground group-hover:text-primary transition-colors">
                            <div className="p-3 bg-background rounded-full w-fit mx-auto shadow-sm">
                                <Upload className="w-6 h-6" />
                            </div>
                            <div className="space-y-1">
                                <p className="text-sm font-medium">{t('config.uploadLogo')}</p>
                                <p className="text-xs opacity-70">{t('config.uploadHint')}</p>
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="relative border border-border rounded-xl p-4 bg-background/30">
                        <div className="flex gap-4 items-center">
                            <div className="flex-shrink-0 w-16 h-16 relative bg-background rounded-lg overflow-hidden shadow-sm border border-border p-2">
                                <img src={config.logoUrl} alt="Logo" className="w-full h-full object-contain" />
                            </div>
                            <div className="flex-grow space-y-3">
                                <div className="space-y-2">
                                    <div className="flex justify-between items-center">
                                        <Label className="text-xs text-muted-foreground">{t('config.logoSize')}</Label>
                                        <span className="text-xs font-medium tabular-nums">{Math.round(config.logoSize * 100)}%</span>
                                    </div>
                                    <Slider
                                        min={0.1}
                                        max={0.4}
                                        step={0.05}
                                        value={[config.logoSize]}
                                        onValueChange={(value) => onChange('logoSize', value[0])}
                                    />
                                </div>
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={onLogoRemove}
                                    className="w-full h-8 text-destructive hover:text-destructive hover:bg-destructive/10"
                                >
                                    <Trash2 className="w-3 h-3 mr-2" />
                                    {t('config.removeLogo')}
                                </Button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </Card>
    );
}