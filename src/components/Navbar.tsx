import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import { LangToggle } from './LangToggle';
import { ThemeSelector } from './ThemeSelector';
import { Button } from './ui/button';

export const Navbar: React.FC = () => {
    const { t } = useTranslation();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { path: '/', label: t('nav.generator') },
        { path: '/about', label: t('nav.about') },
    ];

    return (
        <nav className="glass border-b border-border/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo - Clean, no border/shadow */}
                    <Link to="/" className="flex items-center gap-3 group">
                        <img src="/logo.png" alt="Logo" className="w-14 h-14 object-contain transition-transform group-hover:scale-110" />
                        <div className="flex flex-col">
                            <span className="text-xl font-bold tracking-tight text-foreground">
                                {t('app.title')}
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center gap-6">
                        <div className="flex items-center gap-1">
                            {navLinks.map((link) => (
                                <Button
                                    key={link.path}
                                    variant={location.pathname === link.path ? "secondary" : "ghost"}
                                    asChild
                                >
                                    <Link to={link.path}>
                                        {link.label}
                                    </Link>
                                </Button>
                            ))}
                        </div>
                        <div className="flex items-center gap-2 pl-6 border-l border-border">
                            <ThemeSelector />
                            <LangToggle />
                        </div>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-2">
                        <ThemeSelector />
                        <Button variant="ghost" size="icon" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                        </Button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isMenuOpen && (
                    <div className="md:hidden border-t border-border animate-in slide-in-from-top-5 fade-in duration-200 bg-background/95 backdrop-blur-sm">
                        <div className="p-4 space-y-2">
                            {navLinks.map((link) => (
                                <Button
                                    key={link.path}
                                    variant={location.pathname === link.path ? "secondary" : "ghost"}
                                    className="w-full justify-start"
                                    asChild
                                    onClick={() => setIsMenuOpen(false)}
                                >
                                    <Link to={link.path}>
                                        {link.label}
                                    </Link>
                                </Button>
                            ))}
                            <div className="flex items-center gap-2 pt-4 mt-2 border-t border-border">
                                <LangToggle />
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};