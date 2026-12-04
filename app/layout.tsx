import type { Metadata } from 'next';
import '../assets/css/style.css';
import AnchorBehavior from './anchor-behavior';
import { CartProvider } from './cart';

export const metadata: Metadata = {
  title: 'Entre Grãos | Café com tempo',
  description: 'Entre Grãos: uma experiência conceitual de cafeteria especial.',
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