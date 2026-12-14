import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { FloatingContactButtons } from "@/components/floating-contact-buttons";
import { PlanTripModal } from "@/components/plan-trip-modal";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_NAME, siteUrl } from "@/lib/site";
import Script from "next/script";
import "./globals.css";

// Fonts are self-hosted from src/fonts (SIL Open Font License).
const rozha = localFont({
  src: "../fonts/rozha-one-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-rozha",
  display: "swap",
});

const mukta = localFont({
  src: [
    { path: "../fonts/mukta-latin-400-normal.woff2", weight: "400", style: "normal" },
    { path: "../fonts/mukta-latin-500-normal.woff2", weight: "500", style: "normal" },
    { path: "../fonts/mukta-latin-600-normal.woff2", weight: "600", style: "normal" },
    { path: "../fonts/mukta-latin-700-normal.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-mukta",
  display: "swap",
});

const kalam = localFont({
  src: "../fonts/kalam-latin-400-normal.woff2",
  weight: "400",
  variable: "--font-kalam",
  display: "swap",
  preload: false,
});

const description =
  "Jungle Diaries is a travel and wildlife company in Jim Corbett, Uttarakhand. Stay at Amaltas Villa or Destinn Dhela Retreat on Dhela Road, Ramnagar, and plan safaris and journeys with people who know the forest.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: {
    default: "Jungle Diaries | Stays, Safaris & Journeys in Jim Corbett",
    template: `%s | ${SITE_NAME}`,
  },
  description,
  applicationName: SITE_NAME,
  keywords: [
    "Jim Corbett",
    "Ramnagar",
    "Dhela safari zone",
    "Corbett resort",
    "Amaltas Villa",
    "Destinn Dhela Retreat",
    "Uttarakhand tours",
    "jungle safari",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: "Jungle Diaries | Stays, Safaris & Journeys in Jim Corbett",
    description,
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#131C15",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${rozha.variable} ${mukta.variable} ${kalam.variable}`}>
       <head>
        {/* <!-- Google tag (gtag.js) --> */}
<Script id="google-analytics" strategy="afterInteractive" async src="https://www.googletagmanager.com/gtag/js?id=G-XELKDTE04Q"></Script>
<Script id="google-analytics" strategy="afterInteractive">
  {`window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', 'G-XELKDTE04Q');`}
</Script>

         <Script
          id="google-tag-manager-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-TGT82PWB');
            `,
          }}
        />

   
      </head>
      <body>
         <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TGT82PWB"
            height="0"
            width="0"
            title="Google Tag Manager (noscript)"
            style={{ display: "none", visibility: "hidden" }}
          ></iframe>
        </noscript>
        <Link
          href="#main"
          className="sr-only rounded-card bg-gold px-3.5 py-2 text-gold-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50"
        >
          Skip to content
        </Link>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <FloatingContactButtons />
        <PlanTripModal />
        <ScrollReveal />
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","zbn7cg5q1z");`}
        </Script>
      </body>
    </html>
  );
}
