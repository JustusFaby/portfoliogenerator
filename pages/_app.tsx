import '../styles/globals.css';
import type { AppProps } from 'next/app';
import Head from 'next/head';

// Minimal Next.js App wrapper. Kept intentionally tiny — this file is a good
// place to add global providers (theme, auth, analytics) later if needed.
export default function App({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        {/* Minimal inline SVG favicon to ensure browsers use an empty icon */}
        <link rel="icon" href="data:image/svg+xml,%3Csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2016%2016'%3E%3C/svg%3E" />
      </Head>
      <Component {...pageProps} />
    </>
  );
}