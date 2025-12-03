import { useState, useEffect } from 'react';

export type Theme = 'midnight' | 'cyberpunk' | 'ocean' | 'sunset' | 'aurora' | 'forest';

export const useTheme = () => {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem('theme');
        return (saved as Theme) || 'midnight';
    });

    useEffect(() => {
        const root = window.document.documentElement;

        // Set data-theme attribute
        root.setAttribute('data-theme', theme);

        // Handle Dark Mode Class
        // All new themes are dark-themed or have dark variants, but let's treat them all as dark for now for the "atmospheric" look
        // or strictly define which is which.
        // Midnight, Cyberpunk, Ocean, Sunset, Aurora, Forest -> All generally dark/rich backgrounds?
        // Let's assume they are all "dark" mode compatible for text contrast (white text).
        const isDark = true;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }

        localStorage.setItem('theme', theme);
    }, [theme]);

    return { theme, setTheme };
};
