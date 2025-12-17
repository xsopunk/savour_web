"use client";

import { usePathname, useRouter } from "next/navigation";
import { useLocale } from "next-intl";
import { Globe } from "lucide-react";
import { useState, useTransition } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const LANGUAGES = [
    { code: 'en', label: 'English' },
    { code: 'ar', label: 'العربية', dir: 'rtl' },
    { code: 'tr', label: 'Türkçe' },
    { code: 'az', label: 'Azərbaycan' }
];

export function LanguageSwitcher() {
    const locale = useLocale();
    const router = useRouter();
    const pathname = usePathname();
    const [isPending, startTransition] = useTransition();
    const [isOpen, setIsOpen] = useState(false);

    const handleLanguageChange = (nextLocale: string) => {
        setIsOpen(false);
        startTransition(() => {
            // Replace /en with /ar in the path
            const segments = pathname.split('/');
            segments[1] = nextLocale;
            router.replace(segments.join('/'));
        });
    };

    return (
        <div className="relative z-50">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white transition-colors flex items-center gap-2"
                aria-label="Change Language"
            >
                <Globe size={20} />
                <span className="text-xs font-bold uppercase hidden md:block">{locale}</span>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        className={cn(
                            "absolute top-full mt-2 w-40 rounded-xl bg-neutral-900 border border-white/10 shadow-xl overflow-hidden py-1",
                            locale === 'ar' ? "left-0" : "right-0" // Flip position based on current dir
                        )}
                    >
                        {LANGUAGES.map((lang) => (
                             <button
                                key={lang.code}
                                onClick={() => handleLanguageChange(lang.code)}
                                className={cn(
                                    "w-full text-left px-4 py-2 text-sm hover:bg-white/5 transition-colors flex items-center justify-between",
                                    locale === lang.code ? "text-savore-gold font-bold" : "text-white/80"
                                )}
                             >
                                <span>{lang.label}</span>
                                {locale === lang.code && <div className="w-1.5 h-1.5 rounded-full bg-savore-gold" />}
                             </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
