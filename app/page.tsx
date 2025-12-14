import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Problem } from "@/components/problem"
import { Product } from "@/components/product"
import { Features } from "@/components/features"
import { Specs } from "@/components/specs"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: "Valken Evolution Carbon - Sistema de Transición para Triatlón",
    description:
      "Sistema de fibra de carbono para pedales que elimina el cambio de zapatillas en transiciones de triatlón.",
    brand: {
      "@type": "Brand",
      name: "Valken",
    },
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/PreOrder",
      priceCurrency: "EUR",
      url: "https://valken.com",
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "47",
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main className="min-h-screen bg-background">
        <Header />
        <Hero />
        <Problem />
        <Product />
        <Features />
        <Specs />
        <Testimonials />
        <CTA />
        <Footer />
      </main>
    </>
  )
}
