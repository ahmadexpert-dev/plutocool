import type { Metadata } from "next";

import NavBar from "@/app/NavBar";
import Footer from "@/app/Footer";
import AboutSection from "@/components/about-section";
import PageBanner from "@/components/PageBanner";
import { SITE_NAME, SITE_URL, defaultOgImage } from "@/lib/seo";

const description =
  "Meet Pluto Cool Technical Services, licensed AC technicians serving villas, apartments and commercial spaces across Dubai, 24/7.";

export const metadata: Metadata = {
  title: "About Us",
  description,
  alternates: { canonical: `${SITE_URL}/about` },
  openGraph: {
    title: `About Us | ${SITE_NAME}`,
    description,
    url: `${SITE_URL}/about`,
    siteName: SITE_NAME,
    locale: "en_AE",
    type: "website",
    images: [defaultOgImage],
  },
};

export default function AboutPage() {
  return (
    <>
      <NavBar />

      <div className='relative flex min-h-screen flex-col bg-sky-700/10 font-sans text-zinc-900'>
        <main className='relative z-10 flex w-full flex-1 flex-col'>
          <PageBanner title='About Us' />
          <AboutSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
