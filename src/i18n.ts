import {notFound} from 'next/navigation';
import {getRequestConfig} from 'next-intl/server';
 
// Can be imported from a shared config
const locales = ['en', 'ar', 'az', 'tr'];
 
export default getRequestConfig(async ({locale}) => {
  console.log('Running i18n config for locale:', locale);
  
  // Validate that the incoming `locale` parameter is valid
  if (!locale || !locales.includes(locale as any)) {
      console.warn(`Invalid locale '${locale}' received. Falling back to 'en'.`);
      return {
        messages: (await import(`../messages/en.json`)).default,
        locale: 'en'
      };
  }

  try {
     const messages = (await import(`../messages/${locale}.json`)).default;
     console.log('Loaded messages for:', locale);
     return { messages, locale };
  } catch (error) {
     console.error('Failed to load messages for:', locale, error);
     throw error;
  }
});
