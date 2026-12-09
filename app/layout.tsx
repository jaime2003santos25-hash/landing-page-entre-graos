import type { Metadata } from 'next';
import './globals.css';
import AnchorBehavior from './anchor-behavior';
import { CartProvider } from './cart';

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL
  ?? (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000');

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: 'Entre Grãos | Café especial e cozinha artesanal',
  description: 'Cafés de origem, cozinha artesanal e um espaço acolhedor para aproveitar cada pausa.',
  openGraph: {
    title: 'Entre Grãos | Café especial e cozinha artesanal',
    description: 'Cafés preparados com cuidado, comida feita na hora e um lugar para ficar mais um pouco.',
    type: 'website',
    locale: 'pt_BR',
    siteName: 'Entre Grãos',
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'Café especial servido com cuidado em uma mesa acolhedora',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Entre Grãos | Café especial e cozinha artesanal',
    description: 'Cafés de origem, cozinha artesanal e um espaço acolhedor para aproveitar cada pausa.',
    images: ['/opengraph-image'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body>
        <CartProvider>
          <AnchorBehavior />
          {children}
        </CartProvider>
      </body>
    </html>
  );
}