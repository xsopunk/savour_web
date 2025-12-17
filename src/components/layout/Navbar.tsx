"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "../ui/Button";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { NAVIGATION_DATA } from "@/lib/navigation-data";
import { cn } from "@/lib/utils";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

import { useTranslations, useLocale } from "next-intl";

export function Navbar() {
  const t = useTranslations('Navbar');
  const locale = useLocale();
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const lastScrollY = useRef(0);
  
  // Mega Menu State
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [expandedMobileItem, setExpandedMobileItem] = useState<string | null>(null);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const currentScrollY = latest;
    const previousScrollY = lastScrollY.current;
    
    // Auto-hide logic (only if menu is NOT active & NOT mobile menu)
    if (!activeMenu && !isMobileMenuOpen) {
        if (currentScrollY > 20 && !isScrolled) setIsScrolled(true);
        if (currentScrollY <= 20 && isScrolled) setIsScrolled(false);

        if (currentScrollY < 50) {
            if (!isVisible) setIsVisible(true);
        } else if (currentScrollY - previousScrollY > 5) {
            if (isVisible) setIsVisible(false);
        } else if (currentScrollY - previousScrollY < -5) {
            if (!isVisible) setIsVisible(true);
        }
    }

    lastScrollY.current = currentScrollY;
  });

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => { document.body.style.overflow = "unset"; };
  }, [isMobileMenuOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ 
            y: isVisible ? 0 : -100,
            opacity: isVisible ? 1 : 0
        }}
        transition={{ duration: 0.3 }}
        className={cn(
            "fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 h-20 md:h-24 transition-all duration-300",
            isScrolled ? "bg-savore-green/80 backdrop-blur-md border-b border-white/5 shadow-lg" : "bg-transparent"
        )}
      >
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 shrink-0 relative z-50">
            <span className={cn("font-serif font-bold tracking-tight text-white transition-all", isScrolled ? "text-2xl" : "text-3xl")}>
              Savoré
            </span>
            <div className="h-2 w-2 rounded-full bg-savore-gold animate-pulse mb-1" />
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-8 lg:gap-12 h-full">
            {Object.keys(NAVIGATION_DATA).map((item) => {
               const menuKey = item; // item is already the lowercase key, e.g., "products"
               const hasMenu = NAVIGATION_DATA[menuKey] && NAVIGATION_DATA[menuKey].length > 0;

               return (
                <div 
                    key={item}
                    className="relative h-full flex items-center"
                    onMouseEnter={() => hasMenu && setActiveMenu(menuKey)}
                >
                    <Link
                      href={`/${menuKey}`} // Assuming all top-level links go to /key
                      className={cn(
                          "text-lg font-normal transition-all duration-300 relative group tracking-normal py-4",
                          activeMenu === menuKey ? "text-savore-gold" : "text-white/90 hover:text-savore-gold"
                      )}
                    >
                      {t(item)}
                      {/* Active Indicator */}
                      {activeMenu === menuKey && (
                          <motion.div 
                             layoutId="nav-underline"
                             className="absolute -bottom-1 left-0 w-full h-[2px] bg-savore-gold shadow-[0_0_10px_rgba(255,215,0,0.5)]"
                          />
                      )}
                    </Link>
                </div>
               )
            })}
          </div>

          {/* CTA & Actions */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0 relative z-50">
            
            <LanguageSwitcher />

            <Link 
              href="/login" 
              className="text-lg font-normal text-white/90 hover:text-savore-gold transition-all duration-300 hidden sm:block"
            >
              {t('login')}
            </Link>

            <Button 
              variant="gold" 
              className="hidden sm:inline-flex rounded-full px-6 h-12 text-base font-bold shadow-[0_4px_14px_0_rgba(255,215,0,0.39)] hover:shadow-[0_6px_20px_rgba(255,215,0,0.23)] hover:-translate-y-0.5 transition-all duration-200"
            >
              {t('book_demo')}
            </Button>
            
            {/* Mobile Menu Toggle */}
            <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden text-white p-2 z-50 relative"
            >
               {isMobileMenuOpen ? (
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
               ) : (
                 <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
               )}
            </button>
          </div>

          {/* Mega Menu Dropdown Container */}
          <AnimatePresence>
            {activeMenu && NAVIGATION_DATA[activeMenu] && (
               <motion.div
                 initial={{ opacity: 0, y: 10, height: 0 }}
                 animate={{ opacity: 1, y: 0, height: "auto" }}
                 exit={{ opacity: 0, y: 5, height: 0 }}
                 transition={{ duration: 0.3, ease: "easeOut" }}
                 className="absolute top-full left-0 w-full overflow-hidden bg-[#050A08]/95 backdrop-blur-2xl border-t border-white/10 rounded-b-2xl shadow-3xl"
               >
                  <div className="container mx-auto px-6 py-8">
                     <div className="flex gap-12">
                         {/* Dynamic Sections */}
                         {NAVIGATION_DATA[activeMenu].map((section, idx) => (
                             <div key={idx} className="flex-1 min-w-[200px]">
                                 <h4 className="text-xs font-bold text-white/60 uppercase tracking-widest mb-6 border-b border-white/5 pb-2">
                                     {section.title}
                                 </h4>
                                 <div className="space-y-4">
                                     {section.items.map((link) => (
                                         <Link 
                                           key={link.title} 
                                           href={link.href}
                                           className="flex items-start gap-4 group hover:bg-white/[0.03] p-3 -mx-3 rounded-xl transition-colors"
                                         >
                                             <div className="p-2 rounded-lg bg-white/5 text-savore-gold group-hover:bg-savore-gold group-hover:text-black transition-colors md:mt-1 shadow-inner border border-white/5">
                                                 {link.icon && React.createElement(link.icon as any, { size: 18 })}
                                             </div>
                                             <div>
                                                 <div className="text-white font-bold group-hover:text-savore-gold transition-colors text-sm">
                                                     {link.title}
                                                 </div>
                                                 <p className="text-sm text-white/70 group-hover:text-white/90 transition-colors line-clamp-2 mt-0.5 font-medium">
                                                     {link.description}
                                                 </p>
                                             </div>
                                         </Link>
                                     ))}
                                 </div>
                             </div>
                         ))}
                         
                         {/* Featured Card (Right Side) - Hardcoded for visual flair based on menu */}
                         <div className="hidden lg:block w-[300px] shrink-0 p-6 rounded-xl bg-gradient-to-br from-savore-green to-black border border-white/10 relative overflow-hidden group">
                             <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                             <div className="relative z-10">
                                 <h4 className="text-xl font-bold text-white mb-2">
                                     {activeMenu === 'products' ? "Launch Your Empire" : "Enterprise Grade"}
                                 </h4>
                                 <p className="text-white/70 text-sm mb-4">
                                     {activeMenu === 'products' 
                                        ? "Start with the Core OS and scale as you grow. Fully modular."
                                        : "Trusted by 50+ global chains for unmatched reliability."
                                     }
                                 </p>
                                 <Button variant="outline" size="sm" className="border-savore-gold text-savore-gold hover:bg-savore-gold hover:text-black">
                                     Talk to Sales
                                 </Button>
                             </div>
                         </div>
                     </div>
                  </div>
               </motion.div>
            )}
          </AnimatePresence>

          {/* Mobile Menu Overlay */}
          <AnimatePresence>
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 top-0 left-0 w-full h-screen bg-neutral-950 z-40 flex flex-col pt-24 px-6 overflow-y-auto md:hidden"
                >
                    <div className="flex flex-col gap-6">
                    <div className="flex flex-col gap-2">
                        {Object.keys(NAVIGATION_DATA).map((item) => {
                             const menuKey = item;
                             const hasMenu = NAVIGATION_DATA[menuKey] && NAVIGATION_DATA[menuKey].length > 0;
                             const isExpanded = expandedMobileItem === menuKey;

                             return (
                                <div key={item} className="border-b border-white/10 pb-2">
                                    <div 
                                        className="flex items-center justify-between py-2 cursor-pointer"
                                        onClick={() => {
                                            if (hasMenu) {
                                                setExpandedMobileItem(isExpanded ? null : menuKey);
                                            } else {
                                                setIsMobileMenuOpen(false);
                                            }
                                        }}
                                    >
                                        <span className={cn(
                                            "text-3xl font-bold transition-colors", 
                                            isExpanded ? "text-savore-gold" : "text-white"
                                        )}>
                                            {t(item)}
                                        </span>
                                        {hasMenu && (
                                            <span className={cn("text-white transition-transform", isExpanded ? "rotate-180" : "")}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 9L12 15L18 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                            </span>
                                        )}
                                    </div>

                                    {/* Mobile Submenu Accordion */}
                                    <AnimatePresence>
                                        {isExpanded && hasMenu && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="flex flex-col gap-4 pl-4 py-4">
                                                    {NAVIGATION_DATA[menuKey].map((section, idx) => (
                                                        <div key={idx} className="flex flex-col gap-3">
                                                            <h5 className="text-xs uppercase tracking-widest text-white/40 font-bold">{section.title}</h5>
                                                            {section.items.map((link) => (
                                                                <Link 
                                                                    key={link.title}
                                                                    href={link.href}
                                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                                    className="text-lg text-white/80 hover:text-white flex items-center gap-3"
                                                                >
                                                                    {link.icon && React.createElement(link.icon as any, { size: 16, className: "text-savore-gold" })}
                                                                    {link.title}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                             )
                        })}
                    </div>
                        
                        <div className="h-px w-full bg-white/10 my-4" />
                        
                        <Link 
                            href="/login" 
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-xl text-white/80 hover:text-white"
                        >
                            {t('login')}
                        </Link>
                        
                        <Button 
                            variant="gold" 
                            className="w-full h-14 text-lg font-bold rounded-xl mt-4"
                            onClick={() => setIsMobileMenuOpen(false)}
                        >
                            {t('book_demo')}
                        </Button>
                    </div>
                </motion.div>
            )}
          </AnimatePresence>

      </motion.nav>
    </>
  );
}
