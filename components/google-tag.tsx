import Script from 'next/script';

export default function GoogleTag({
  GA_ID,
  initialConsent,
}: {
  GA_ID: string | undefined;
  initialConsent: 'granted' | 'denied';
}) {
  GA_ID = GA_ID || process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script
        id="gtag-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            
            // Default denied until user accepts
            gtag('consent', 'default', {
              ad_storage: '${initialConsent}',
              ad_user_data: '${initialConsent}',
              ad_personalization: '${initialConsent}',
              analytics_storage: '${initialConsent}'
            });
            gtag('config', '${GA_ID}', {
              page_path: window.location.pathname,
            });
          `,
        }}
      />
    </>
  );
}
