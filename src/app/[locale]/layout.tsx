import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Playfair_Display, Inter } from "next/font/google";
import "../globals.css"; // Corrected path since we moved down one level
import { NextIntlClientProvider } from 'next-intl';
import { getMessages, setRequestLocale } from 'next-intl/server';

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
  weight: ["400", "500", "600", "700"],
});

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair-display",
  weight: ["400", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  metadataBase: new URL('https://www.savore.app'),
  title: {
    default: "Savoré | The Operating System for Modern Hospitality",
    template: "%s | Savoré"
  },
  description: "Enterprise POS, Inventory, and AI Forecasting for global restaurant chains.",
  openGraph: {
    title: "Savoré",
    description: "The all-in-one operating system for modern hospitality.",
    url: 'https://www.savore.app',
    siteName: 'Savoré',
    locale: 'en_US',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function RootLayout({
  children,
  params
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  setRequestLocale(locale);
  
  const messages = await getMessages({ locale });
  const direction = locale === 'ar' ? 'rtl' : 'ltr';

  return (
    <html lang={locale} dir={direction} className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${plusJakartaSans.variable} ${playfairDisplay.variable} ${inter.variable} antialiased bg-black text-white`}
      >
        <NextIntlClientProvider messages={messages} locale={locale}>
           {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
