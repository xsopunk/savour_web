"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import { Facebook, Linkedin, Youtube, Instagram } from "lucide-react";
import { NAVIGATION_DATA } from "@/lib/navigation-data";
import { cn } from "@/lib/utils";

export function Footer() {
  const t = useTranslations('Footer');
  
  // Custom list for Comparisons since they aren't in main nav data
  const comparisons = [
    { key: "vs_apicbase", href: "/comparisons/apicbase" },
    { key: "vs_marketman", href: "/comparisons/marketman" },
    { key: "vs_toast", href: "/comparisons/toast" }, // Fixed key from vs_material_control to match json if needed, but JSON has vs_toast
    { key: "vs_r365", href: "/comparisons/restaurant365" },
    { key: "vs_oracle", href: "/comparisons/oracle" },
  ];

  return (
    <footer className="bg-[#050A08] border-t border-white/10 text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        
        <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-6 gap-x-8 gap-y-12 mb-20">
            
            {/* Brand Column (Logo + Socials for Desktop) */}
            <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
                <Link href="/" className="flex items-center gap-2">
                    <span className="font-serif font-bold text-3xl tracking-tight text-white">
                    Savoré
                    </span>
                    <div className="h-2 w-2 rounded-full bg-savore-gold mb-1" />
                </Link>
                
                {/* Social Icons */}
                <div className="flex items-center gap-4">
                    <SocialLink href="#" icon={Facebook} />
                    <SocialLink href="#" icon={Linkedin} />
                    <SocialLink href="#" icon={Youtube} />
                    <SocialLink href="#" icon={Instagram} />
                </div>
            </div>

            {/* Product Column */}
            <div className="col-span-1">
                <h4 className="font-bold text-white mb-6">{t('cols.product')}</h4>
                <ul className="space-y-4">
                    {/* Combine Front of House & Back of House for footer compactness or list all */}
                    {NAVIGATION_DATA.products.map(section => (
                        section.items.map(item => (
                             <li key={item.href}>
                                <Link href={item.href} className="text-white/60 hover:text-savore-gold transition-colors text-sm">
                                    {item.title}
                                </Link>
                             </li>
                        ))
                    ))}
                    {/* Intelligence Section */}
                     {NAVIGATION_DATA.products.find(s => s.title === 'Intelligence')?.items.map(item => (
                         <li key={item.href}>
                            <Link href={item.href} className="text-white/60 hover:text-savore-gold transition-colors text-sm">
                                {item.title}
                            </Link>
                         </li>
                     ))}
                </ul>
            </div>

             {/* Comparisons Column (Static/Manual) */}
             <div className="col-span-1">
                <h4 className="font-bold text-white mb-6">{t('cols.comparisons')}</h4>
                <ul className="space-y-4">
                    {comparisons.map((item) => (
                        <li key={item.key}>
                            <Link href="#" className="text-white/60 hover:text-savore-gold transition-colors text-sm">
                                {t(`comparisons.${item.key}`)}
                            </Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Company Column */}
            <div className="col-span-1">
                 <h4 className="font-bold text-white mb-6">{t('cols.company')}</h4>
                 <ul className="space-y-4">
                     {NAVIGATION_DATA.company[0].items.map(item => (
                         <li key={item.href}>
                            <Link href={item.href} className="text-white/60 hover:text-savore-gold transition-colors text-sm">
                                {item.title}
                            </Link>
                         </li>
                     ))}
                     {/* Add Legal Links manually if not in nav data */}
                     <li>
                        <Link href="/privacy" className="text-white/60 hover:text-savore-gold transition-colors text-sm">
                            {t('legal.privacy')}
                        </Link>
                     </li>
                 </ul>
            </div>

            {/* Resources Column */}
            <div className="col-span-1">
                <h4 className="font-bold text-white mb-6">{t('cols.resources')}</h4>
                <ul className="space-y-4">
                     {NAVIGATION_DATA.resources[0].items.map(item => (
                         <li key={item.href}>
                            <Link href={item.href} className="text-white/60 hover:text-savore-gold transition-colors text-sm">
                                {item.title}
                            </Link>
                         </li>
                     ))}
                </ul>
            </div>

        </div>

        {/* Bottom Bar: Copyright & Design Credit */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/40">
            <div className="flex flex-col md:flex-row items-center gap-1 md:gap-4">
                <p>
                    {t('copyright')} {t('rights')}
                </p>
                <div className="hidden md:block w-1 h-1 rounded-full bg-white/20" />
                <p className="flex items-center gap-1">
                    {t('part_of')} 
                    <a href="https://icacorp.org" target="_blank" rel="noopener noreferrer" className="text-white/60 hover:text-white underline">
                        icacorp.org
                    </a>
                </p>
            </div>

            <div className="flex gap-6">
                 <Link href="/terms" className="hover:text-white transition-colors">{t('legal.terms')}</Link>
                 <Link href="/privacy" className="hover:text-white transition-colors">{t('legal.privacy')}</Link>
                 <Link href="/cookies" className="hover:text-white transition-colors">{t('legal.cookie')}</Link>
            </div>
        </div>

      </div>
    </footer>
  );
}

function SocialLink({ href, icon: Icon }: { href: string; icon: any }) {
    return (
        <a 
            href={href} 
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-black hover:bg-savore-gold hover:border-savore-gold transition-all duration-300"
        >
            <Icon size={18} />
        </a>
    )
}
