import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'TaskSpark - Ignite Your Impact',
  description: 'Micro-volunteering, instantly matched. Find and engage in meaningful volunteer work within minutes.',
  keywords: ['volunteering', 'micro-tasks', 'community', 'impact', 'base', 'miniapp'],
  openGraph: {
    title: 'TaskSpark - Ignite Your Impact',
    description: 'Micro-volunteering, instantly matched',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}
