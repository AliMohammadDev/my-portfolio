import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { preferencesScript } from './preferences-script';
import PageLoader from '../components/PageLoader';
import '../index.css';

export const metadata: Metadata = {
  applicationName: 'Ali Mohammad Portfolio',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <script
          id="portfolio-preferences"
          dangerouslySetInnerHTML={{ __html: preferencesScript }}
        />
      </head>
      <body>
        <PageLoader />
        <noscript><style>{'.page-loader { display: none; }'}</style></noscript>
        {children}
      </body>
    </html>
  );
}
