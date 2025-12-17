
import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";
import { useTranslations } from "next-intl";
import { getTranslations } from 'next-intl/server';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'Products.qr-menu' });
 
  return {
    title: t('title'),
    description: t('description')
  };
}

export default function QRMenuPage() {
  const t = useTranslations('Products.qr-menu');

  return (
    <ProductPageTemplate
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        heroImage="/visuals/qr-menu.png"
        benefits={[
            t('b_1'), 
            t('b_2'), 
            t('b_3'),
            t('b_4')
        ]}
        features={[
            {
                title: t('f_1_title'),
                description: t('f_1_desc'),
                icon: 'Palette'
            },
            {
                title: t('f_2_title'),
                description: t('f_2_desc'),
                icon: 'CreditCard'
            },
            {
                title: t('f_3_title'),
                description: t('f_3_desc'),
                icon: 'Globe'
            }
        ]}
    />
  );
}
