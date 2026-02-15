'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, Home, Calendar, Phone, Info, Leaf, Globe } from 'lucide-react';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '@/lib/language-context';

export function NavBar() {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const { language, setLanguage, t } = useLanguage();

    const navItems = [
        { name: t('nav.home'), href: '/', icon: Home },
        { name: t('nav.pooja_timings'), href: '/pooja-timings', icon: Calendar },
        { name: t('nav.vazhipadu'), href: '/vazhipadu', icon: Leaf },
        { name: t('nav.events'), href: '/events', icon: Calendar },
        { name: t('nav.contact'), href: '/contact', icon: Phone },
    ];

    const toggleLanguage = () => {
        setLanguage(language === 'en' ? 'ml' : 'en');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 dark:bg-black/90 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 shadow-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-maroon to-gold flex items-center justify-center text-white font-bold">
                            ॐ
                        </div>
                        <span className="font-serif text-xl font-bold text-neutral-900 dark:text-white tracking-wide">
                            Poovathoor Sree Chavarambalam
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-6">
                        {navItems.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center text-sm font-medium transition-colors hover:text-maroon dark:hover:text-gold",
                                    pathname === item.href
                                        ? "text-maroon dark:text-gold border-b-2 border-maroon dark:border-gold"
                                        : "text-neutral-600 dark:text-neutral-400"
                                )}
                            >
                                {item.name}
                            </Link>
                        ))}

                        {/* Language Switcher */}
                        <button
                            onClick={toggleLanguage}
                            className="flex items-center gap-1 text-sm font-medium text-neutral-600 hover:text-maroon transition-colors"
                        >
                            <Globe size={16} />
                            {language === 'en' ? 'MAL' : 'ENG'}
                        </button>

                        <Link
                            href="/donate"
                            className="bg-maroon hover:bg-maroon-light text-white px-4 py-2 rounded-full text-sm font-medium transition-colors shadow-md"
                        >
                            {t('nav.donate')}
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden flex items-center gap-4">
                        <button
                            onClick={toggleLanguage}
                            className="text-neutral-600 hover:text-maroon transition-colors"
                        >
                            <span className="text-xs font-bold">{language === 'en' ? 'MAL' : 'ENG'}</span>
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="text-neutral-600 dark:text-neutral-400 hover:text-maroon transition-colors"
                        >
                            {isOpen ? <X size={24} /> : <Menu size={24} />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white dark:bg-black border-t border-neutral-200 dark:border-neutral-800"
                    >
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navItems.map((item) => (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className={cn(
                                        "flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-colors",
                                        pathname === item.href
                                            ? "bg-sandalwood-light/20 text-maroon dark:text-gold"
                                            : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900"
                                    )}
                                >
                                    <item.icon size={18} />
                                    {item.name}
                                </Link>
                            ))}
                            <Link
                                href="/donate"
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-center w-full mt-4 bg-maroon text-white px-4 py-3 rounded-lg font-bold shadow-md"
                            >
                                {t('nav.donate')}
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
