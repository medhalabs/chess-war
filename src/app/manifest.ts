import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Chess War', short_name: 'Chess War', description: 'Outnumbered chess battles.',
    start_url: '/', display: 'standalone', background_color: '#5c1414', theme_color: '#5c1414',
    icons: [{ src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' }],
  };
}
