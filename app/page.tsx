import HeroSection from "./HeroSection";
import NavBar from "./NavBar";
import DetailedServicesSection from "@/components/DetailedServicesSection";
import Footer from "./Footer";
import CardGridSection from "@/components/card-grid-section";
import AboutSection from "@/components/about-section";
import BeforeAfterSlider from "@/components/BeforeAfterSlider";
import ServiceTicker from "@/components/ServiceTicker";
import { phoneLink } from "@/lib/contact";
import { SERVICES, serviceHref } from "@/lib/services";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    // LocalBusiness alongside HVACBusiness so every reader recognises the business node
    "@type": ["LocalBusiness", "HVACBusiness"],
    name: "Pluto Cool Technical Services",
    description:
      "AC repair & maintenance, duct & coil cleaning, AC installation, MEP services & AMC, painting, and HVAC ducting & VAV in Dubai.",
    image: "https://www.plutocool.com/company_logo.png",
    logo: "https://www.plutocool.com/company_logo.png",
    "@id": "https://www.plutocool.com/#business",
    url: "https://www.plutocool.com",
    telephone: phoneLink.replace("tel:", ""),
    email: "hello@plutocool.com",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Dubai",
      addressRegion: "Dubai",
      addressCountry: "AE",
    },
    openingHoursSpecification: {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
    // sameAs: add the business's real social profile URLs here once they exist
    areaServed: {
      "@type": "AdministrativeArea",
      name: "Dubai",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: SERVICES.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.summary,
          url: `https://www.plutocool.com${serviceHref(service.slug)}`,
        },
      })),
    },
  };

  return (
    <>
      {/* Injecting JSON-LD Schema to the head */}
      <script type='application/ld+json' dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {/* Sticky/Fixed Navigation Bar */}
      <NavBar />
      {/*homepage UI starts here */}
      <div className='relative flex min-h-screen flex-col bg-sky-700/10 font-sans text-zinc-900 transition-colors duration-200 dark:bg-zinc-950 dark:text-zinc-50'>
        {/* Main Content Area */}
        <main className='relative flex flex-1 flex-col w-full items-center justify-start z-10'>
          <HeroSection />
          <ServiceTicker />
          <CardGridSection />
          <DetailedServicesSection />
          <BeforeAfterSlider src="/deep_clean.png" alt="Technician cleaning an indoor split AC unit" />
          <AboutSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
