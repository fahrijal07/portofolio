import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Splash } from "@/components/Splash";
import { Aurora } from "@/components/Aurora";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Navbar } from "@/components/Navbar";
import { BackToTop } from "@/components/BackToTop";

export const metadata: Metadata = {
  title: "Muhammad Fahri Rijal — Portofolio Developer",
  description: "Portofolio mahasiswa Teknik Informatika — proyek, skill, dan pengalaman.",
  openGraph: {
    title: "Muhammad Fahri Rijal — Portofolio Developer",
    description: "Portofolio mahasiswa Teknik Informatika — proyek, skill, dan pengalaman.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#060a14",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// Terapkan tema tersimpan sebelum paint agar tidak berkedip.
const themeInit = `(function(){try{if(localStorage.getItem('portfolio-theme')==='light')document.documentElement.setAttribute('data-theme','light')}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/devicon/2.15.1/devicon.min.css" />
        <noscript>
          <style>{`.splash{display:none!important}.navbar,.tabbar,.hero *{opacity:1!important;transform:none!important;filter:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <Providers>
          <Splash />
          <Aurora />
          <ScrollProgress />
          <Navbar />
          <main>{children}</main>
          <BackToTop />
        </Providers>
      </body>
    </html>
  );
}
