"use client";

import React from "react";
import { ProductPageTemplate } from "@/components/templates/ProductPageTemplate";
import { useTranslations } from "next-intl";

export default function RecipeCostingPage() {
  const t = useTranslations('Products.recipe-costing');

  return (
    <ProductPageTemplate
        title={t('title')}
        subtitle={t('subtitle')}
        description={t('description')}
        heroImage="/visuals/recipe-costing.png"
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
                icon: 'TrendingDown'
            },
            {
                title: t('f_2_title'),
                description: t('f_2_desc'),
                icon: 'PieChart'
            },
            {
                title: t('f_3_title'),
                description: t('f_3_desc'),
                icon: 'Layers'
            }
        ]}
    />
  );
}
