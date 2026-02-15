'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface AuraCardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

export function AuraCard({ children, className, delay = 0, ...props }: AuraCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
            className={cn(
                "bg-white dark:bg-neutral-900 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-800 p-6 relative overflow-hidden",
                className
            )}
            {...props as any}
        >
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon opacity-80" />
            {children}
        </motion.div>
    );
}
