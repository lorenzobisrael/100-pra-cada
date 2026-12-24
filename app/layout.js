import "./globals.css";
import Script from "next/script";

const SITE = "https://leilaodos100.vercel.app";
const clarityId = process.env.NEXT_PUBLIC_CLARITY_ID;
const gaId = process.env.NEXT_PUBLIC_GA_ID;
const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;

export const metadata = {
  metadataBase: new URL(SITE),
  title: "Leilão dos 100 — leilão de jogadores com 100 pila",
  description:
    "Monte seu time com 100 pila: o mesmo jogador aparece para todo mundo, quem der o maior lance leva. Jogue com amigos ou contra o computador.",
  keywords: ["leilão de jogadores", "jogo de futebol", "montar time", "100 pila", "multiplayer"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Leilão dos 100",
    description: "100 pila na mão. Um time para montar. Quem leva os craques?",
    url: SITE,
    siteName: "Leilão dos 100",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Leilão dos 100",
    description: "100 pila na mão. Um time para montar. Quem leva os craques?",
  },
  ...(googleVerification ? { verification: { google: googleVerification } } : {}),
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body
        style={{
          margin: 0,
          fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
          background: "#ffffff",
          color: "#09090b",
          minHeight: "100vh",
        }}
      >
        {children}
        {clarityId ? (
          <Script id="microsoft-clarity" strategy="afterInteractive">
            {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y)})(window,document,"clarity","script","${clarityId}");`}
          </Script>
        ) : null}
        {gaId ? (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        ) : null}
      </body>
    </html>
  );
}
