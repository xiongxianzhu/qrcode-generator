import React from 'react';
import { useTranslation } from 'react-i18next';
import { Github } from 'lucide-react';

export const Footer: React.FC = () => {
    const { t } = useTranslation();
    const year = new Date().getFullYear();

    return (
        <footer className="border-t border-gray-200/50 dark:border-gray-800/50 bg-white/50 dark:bg-gray-900/50 mt-auto glass-light">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                        {t('footer.copyright', { year })}
                    </p>

                    <div className="flex items-center gap-6">
                        {/* GitHub Link */}
                        <a
                            href="https://github.com/xiongxianzhu/qrcode-generator"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-500 hover:text-gray-900 dark:hover:text-gray-100 transition-colors"
                            title="GitHub Repository"
                        >
                            <Github className="w-5 h-5" />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
};
