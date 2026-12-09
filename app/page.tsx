import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Platforms from "@/components/Platforms";
import Products from "@/components/Products";
import FeaturedProduct from "@/components/FeaturedProduct";
import WhyRaven from "@/components/WhyRaven";
import ProductsGallery from "@/components/ProductsGallery";
import DealerProgram from "@/components/DealerProgram";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Raven Arms",
  url: "https://raven-arms.vercel.app",
  logo: "https://raven-arms.vercel.app/favicon.ico",
  description:
    "Premium CNC-machined firearm components and accessories designed and manufactured in Poland.",
  address: {
    "@type": "PostalAddress",
    addressCountry: "PL",
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(organizationSchema),
        }}
      />

      <main className="bg-black text-white">
        <Navbar />

        <Hero />

        <Platforms />

        <Products />

        <FeaturedProduct />

        <WhyRaven />

        <ProductsGallery />

        <DealerProgram />

        <Contact />

        <Footer />
      </main>
    </>
  );
}
