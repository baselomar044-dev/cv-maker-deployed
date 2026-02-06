import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CVProvider } from '@/lib/CVContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'CV Maker | منشئ السيرة الذاتية',
  description: 'Create professional CVs with ease - أنشئ سيرتك الذاتية باحترافية',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar" suppressHydrationWarning>
      <body className={inter.className}>
        <CVProvider>
          {children}
        </CVProvider>
      </body>
    </html>
  );
}
