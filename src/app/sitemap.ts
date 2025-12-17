import { MetadataRoute } from 'next';

const baseUrl = 'https://www.savore.app'; // Placeholder domain
const locales = ['en', 'ar', 'tr', 'az'];

const routes = [
  '', // Home
  '/pricing',
  '/company/about',
  '/company/contact',
  '/products/qr-menu',
  '/products/unified-pos',
  '/products/inventory',
  '/products/stock-procurement',
  '/products/recipe-costing',
  '/products/ai-forecasting',
  '/products/enterprise-dashboard',
];

export default function sitemap(): MetadataRoute.Sitemap {
  const sitemapEntries: MetadataRoute.Sitemap = [];

  routes.forEach(route => {
    locales.forEach(locale => {
      sitemapEntries.push({
        url: `${baseUrl}/${locale}${route}`,
        lastModified: new Date(),
        changeFrequency: route === '' ? 'daily' : 'weekly',
        priority: route === '' ? 1 : 0.8,
      });
    });
  });

  return sitemapEntries;
}
