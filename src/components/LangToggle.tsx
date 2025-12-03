import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';

export const LangToggle: React.FC = () => {
    const { i18n, t } = useTranslation();

    const toggleLang = () => {
        const newLang = i18n.language.startsWith('zh') ? 'en' : 'zh';
        i18n.changeLanguage(newLang);
    };

    return (
        <button
            onClick={toggleLang}
            className="h-9 px-3 flex items-center gap-2 rounded-md bg-transparent hover:bg-accent hover:text-accent-foreground transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            aria-label={t('language.toggle')}
        >
            <Languages className="w-4 h-4" />
            <span className="text-sm font-medium hidden md:inline-block">
                {i18n.language.startsWith('zh') ? '中文' : 'English'}
            </span>
        </button>
    );
};
