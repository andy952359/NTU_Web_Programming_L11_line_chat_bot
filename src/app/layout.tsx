import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'LINE Course Bot',
  description: 'NTU Web Programming course consultation LINE bot',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
