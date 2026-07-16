import type { Metadata } from 'next'
import localFont from 'next/font/local'
import Script from 'next/script'
import './globals.css'

const dmSans = localFont({
  src: './fonts/DMSans.ttf',
  variable: '--font-dm-sans',
  weight: '100 900',
  style: 'normal',
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://gdesadecom.rs'),
  title: {
    default: 'Gde sa decom? — Aktivnosti za decu u Srbiji | Igralište app',
    template: '%s | Gde sa decom?',
  },
  description:
    'Pronađite najbolja igrališta, kreativne radionice, sportske aktivnosti i događaje za decu u Beogradu i Srbiji.',
  keywords: [
    'aktivnosti za decu',
    'igrališta Beograd',
    'radionice za decu',
    'dečiji rođendani',
    'sportske aktivnosti deca',
    'gde sa decom',
    'igralište app',
  ],
  authors: [{ name: 'Gde sa decom?' }],
  openGraph: {
    type: 'website',
    locale: 'sr_RS',
    url: 'https://gdesadecom.rs',
    siteName: 'Gde sa decom?',
    title: 'Gde sa decom? — Aktivnosti za decu u Srbiji',
    description:
      'Pronađite najbolja igrališta, radionice i događaje za decu.',
    images: [
      {
        url: '/images/family-discovery-illustration.webp',
        width: 1672,
        height: 941,
        alt: 'Gde sa decom? — ideje za dečije aktivnosti u Srbiji',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Gde sa decom? — Aktivnosti za decu u Srbiji',
    description:
      'Pronađite najbolja igrališta, radionice i događaje za decu.',
    images: ['/images/family-discovery-illustration.webp'],
  },
  robots: {
    index: true,
    follow: true,
  },
  alternates: {
    canonical: 'https://gdesadecom.rs',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="sr">
      <head>
        {/* Google Analytics GA4 */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-T8K623H5B0"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-T8K623H5B0');
          `}
        </Script>
      </head>
      <body className={`${dmSans.variable} font-sans bg-warm text-ink antialiased leading-relaxed`}>
        {children}
      </body>
    </html>
  )
}
