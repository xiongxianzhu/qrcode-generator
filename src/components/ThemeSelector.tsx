import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { useTranslation } from 'react-i18next';
import { Palette, Check } from 'lucide-react';
import { Button } from './ui/button';
import { cn } from '../lib/utils';

export const ThemeSelector: React.FC = () => {
    const { theme, setTheme } = useTheme();
    const { t } = useTranslation();
    const [isOpen, setIsOpen] = React.useState(false);
    const dropdownRef = React.useRef<HTMLDivElement>(null);

    const themes: { id: string; labelKey: string; preview: string }[] = [
        { id: 'midnight', labelKey: 'theme.midnight', preview: 'bg-slate-900 border border-slate-800' },
        { id: 'cyberpunk', labelKey: 'theme.cyberpunk', preview: 'bg-black border border-pink-500 shadow-[0_0_5px_rgba(255,0,255,0.5)]' },
        { id: 'ocean', labelKey: 'theme.ocean', preview: 'bg-cyan-950 border border-cyan-800' },
        { id: 'sunset', labelKey: 'theme.sunset', preview: 'bg-gradient-to-br from-orange-900 to-purple-900' },
        { id: 'aurora', labelKey: 'theme.aurora', preview: 'bg-gradient-to-br from-green-900 to-purple-900' },
        { id: 'forest', labelKey: 'theme.forest', preview: 'bg-green-950 border border-green-900' },
    ];

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <Button
                variant="ghost"
                onClick={() => setIsOpen(!isOpen)}
                className="h-9 px-3 border border-border/50 bg-background/50 hover:bg-accent hover:text-accent-foreground transition-all gap-2"
                aria-label="Select Theme"
            >
                <Palette className="w-4 h-4" />
                <span className="text-sm font-medium hidden md:inline-block">
                    {t(`theme.${theme}`)}
                </span>
            </Button>

            {isOpen && (
                <div className="absolute right-0 mt-3 w-64 bg-popover/95 backdrop-blur-xl rounded-xl shadow-2xl border border-border/50 p-4 z-50 animate-in fade-in zoom-in-95 slide-in-from-top-2">
                    <div className="flex items-center gap-2 mb-3 px-1">
                        <Palette className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium text-foreground">
                            {t('theme.colorTheme', 'Theme')}
                        </span>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                        {themes.map((item) => (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setTheme(item.id as any);
                                    setIsOpen(false);
                                }}
                                className={cn(
                                    "group relative flex flex-col items-center gap-2 p-3 rounded-lg border transition-all hover:bg-accent",
                                    theme === item.id ? "border-primary bg-accent" : "border-transparent"
                                )}
                            >
                                <div className={cn("w-full h-8 rounded-md shadow-sm", item.preview)} />
                                <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground">
                                    {t(item.labelKey)}
                                </span>
                                {theme === item.id && (
                                    <div className="absolute top-2 right-2">
                                        <Check className="w-3 h-3 text-primary" />
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};
