import React from 'react';
import { useTranslation } from 'react-i18next';
import { Languages } from 'lucide-react';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "./ui/select"

export const LangToggle: React.FC = () => {
    const { i18n } = useTranslation();

    const handleValueChange = (value: string) => {
        i18n.changeLanguage(value);
    };

    // Determine current language value
    const currentLang = i18n.language.startsWith('zh') ? 'zh' : 'en';

    return (
        <Select value={currentLang} onValueChange={handleValueChange}>
            <SelectTrigger className="w-[120px] h-9 bg-transparent border-none focus:ring-0 focus:ring-offset-0 shadow-none data-[state=open]:bg-accent/50">
                <div className="flex items-center gap-2">
                    <Languages className="w-4 h-4 text-muted-foreground" />
                    <SelectValue placeholder="Language" />
                </div>
            </SelectTrigger>
            <SelectContent>
                <SelectItem value="zh">中文</SelectItem>
                <SelectItem value="en">English</SelectItem>
            </SelectContent>
        </Select>
    );
};
