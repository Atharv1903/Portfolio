import Script from "next/script";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({ subsets: ["latin"], axes: ["wdth"], display: "swap", variable: "--font" });
const ga = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS;
const description = "Atharv Kharmate is an AI & Data Engineer in Pune, India, building LLM apps, data pipelines, real-time ML and full-stack products.";

export const metadata = {
  metadataBase: new URL("https://atharvkharmate.vercel.app"),
  title: "Atharv Kharmate | AI & Data Engineer",
  description,
  themeColor: "#06141b",
  icons: { icon: "/images/favicon.png" },
  openGraph: { title: "Atharv Kharmate | AI & Data Engineer", description, url: "/", type: "website" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={archivo.variable}>
      <body>
        {children}
        {ga && (
          <>
            <Script strategy="lazyOnload" src={`https://www.googletagmanager.com/gtag/js?id=${ga}`} />
            <Script id="ga" strategy="lazyOnload">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${ga}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
