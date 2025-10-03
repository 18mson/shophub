import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/ThemeProvider';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'ShopHub - Your Premium Shopping Destination',
  description: 'Discover amazing products with our curated shopping experience. Browse electronics, jewelry, clothing, and more.',
  keywords: 'shopping, ecommerce, products, electronics, fashion',
  openGraph: {
    title: 'ShopHub - Your Premium Shopping Destination',
    description: 'Discover amazing products with our curated shopping experience',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider>
          <div className="min-h-screen flex flex-col items-center">
            <Header />
            <main className="flex-1">{children}</main>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
