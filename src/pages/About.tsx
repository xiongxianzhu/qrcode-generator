import React from 'react';
import { useTranslation } from 'react-i18next';
import { QrCode, Shield, Zap, Globe } from 'lucide-react';

export const About: React.FC = () => {
    const { t } = useTranslation();

    const features = [
        {
            icon: <Zap className="w-6 h-6 text-yellow-500" />,
            title: t('about.features.fast.title'),
            desc: t('about.features.fast.desc'),
        },
        {
            icon: <Shield className="w-6 h-6 text-green-500" />,
            title: t('about.features.secure.title'),
            desc: t('about.features.secure.desc'),
        },
        {
            icon: <Globe className="w-6 h-6 text-blue-500" />,
            title: t('about.features.international.title'),
            desc: t('about.features.international.desc'),
        },
        {
            icon: <QrCode className="w-6 h-6 text-purple-500" />,
            title: t('about.features.quality.title'),
            desc: t('about.features.quality.desc'),
        },
    ];

    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                    {t('app.title')}
                </h1>
                <p className="text-xl text-gray-600 dark:text-gray-300">
                    {t('app.description')}
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-shadow"
                    >
                        <div className="bg-gray-50 dark:bg-gray-700 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
                            {feature.icon}
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                            {feature.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400">
                            {feature.desc}
                        </p>
                    </div>
                ))}
            </div>

            <div className="mt-16 text-center border-t border-gray-200 dark:border-gray-800 pt-8">
                <p className="text-gray-500 dark:text-gray-400">
                    {t('about.footer')}
                </p>
            </div>
        </div>
    );
};
