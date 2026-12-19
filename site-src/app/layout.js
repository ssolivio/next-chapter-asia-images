import './globals.css';
import { ClerkProvider } from '@clerk/nextjs';
import Header from './components/Header';
import Footer from './components/Footer';
import Tawk from './components/Tawk';
import Announce from './components/Announce';
import WhatsApp, { WA_NUMBER } from './components/WhatsApp';
import { SITE } from '../lib/config';
import { AUTH_ON } from '../lib/auth';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Next Chapter Asia: retire in Asia with help', template: '%s | Next Chapter Asia' },
  description: 'Visa, insurance, budget and financial planning, a home or hotel, and help finding licensed medical care for retirees moving to Asia. Now open in the Philippines.',
};

const look = { variables: { colorPrimary: '#0F3D73', colorText: '#0F1E36', fontFamily: 'Hanken Grotesk, system-ui, sans-serif', borderRadius: '12px' } };

export default function RootLayout({ children }) {
  const page = (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Instrument+Serif&family=Hanken+Grotesk:wght@400;500;600&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Announce />
        <Header />
        <main>{children}</main>
        <Footer />
        {WA_NUMBER ? <WhatsApp /> : <Tawk />}
      </body>
    </html>
  );
  return AUTH_ON
    ? <ClerkProvider appearance={look} afterSignOutUrl="/" signInUrl="/sign-in" signUpUrl="/sign-up" signInFallbackRedirectUrl="/account" signUpFallbackRedirectUrl="/account">{page}</ClerkProvider>
    : page;
}
