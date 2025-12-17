"use client";

import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";
import { useTranslations } from "next-intl";

export default function AIForecastingPage() {
  const t = useTranslations('Products.ai-forecasting');

  return (
    <ProductPageTemplate
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        heroImage="/visuals/ai-forecast.png"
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
                icon: 'CalendarClock'
            },
            {
                title: t('f_2_title'),
                description: t('f_2_desc'),
                icon: 'LineChart'
            },
            {
                title: t('f_3_title'),
                description: t('f_3_desc'),
                icon: 'BrainCircuit'
            }
        ]}
    />
  );
}
