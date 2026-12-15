import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';
import './globals.css';

const inter = Inter({ subsets: ['latin'] });

const GITHUB = 'https://github.com/hieudoanm/stroke.ai';
const BASE = process.env.NODE_ENV === 'production' ? '/stroke.ai' : '';
const LOGO =
  process.env.NODE_ENV === 'production' ? '/stroke.ai/logo.svg' : '/logo.svg';

const DESCRIPTION =
  'stroke.ai catalogues public OpenNeuro fMRI datasets, orchestrates fMRIPrep fsLR CIFTI preprocessing on GitHub Actions, and produces tensor shards for stroke foundation-model training.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/stroke.ai/'),
  title: {
    default: 'stroke.ai — OpenNeuro fMRI pipeline',
    template: '%s — stroke.ai',
  },
  description: DESCRIPTION,
  keywords: [
    'stroke',
    'fMRI',
    'OpenNeuro',
    'fMRIPrep',
    'CIFTI',
    'foundation model',
    'GitHub Actions',
  ],
  authors: [{ name: 'hieudoanm', url: GITHUB }],
  category: 'science',
  formatDetection: { email: false, telephone: false, address: false },
  openGraph: {
    siteName: 'stroke.ai',
    type: 'website',
    title: 'stroke.ai — OpenNeuro fMRI pipeline',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/stroke.ai/',
    images: [`${BASE}/og.png`],
  },
  twitter: { card: 'summary_large_image', images: [`${BASE}/og.png`] },
  icons: {
    icon: [{ url: `${BASE}/favicon.svg`, type: 'image/svg+xml' }],
  },
};

const NAV_LINKS = [
  { label: 'Pipeline', href: '#pipeline' },
  { label: 'Workflows', href: '#workflows' },
];

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="stroke-light"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body className="bg-base-100 text-base-content m-0 leading-relaxed">
      <Navbar logoSrc={LOGO} links={NAV_LINKS} githubUrl={GITHUB} />
      {children}
      <Footer
        name="stroke.ai"
        tagline="OpenNeuro fMRI infrastructure"
        githubUrl={GITHUB}
      />
    </body>
  </html>
);

export default RootLayout;
