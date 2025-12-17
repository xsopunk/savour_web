import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Savoré OS',
    short_name: 'Savoré',
    description: 'The all-in-one operating system for modern hospitality. Automate operations, predict sales, and deliver flawless dining experiences.',
    start_url: '/',
    display: 'standalone',
    background_color: '#050A08',
    theme_color: '#D4AF37',
    icons: [
      {
        src: '/favicon.ico',
        sizes: 'any',
        type: 'image/x-icon',
      },
    ],
  };
}
