import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { ProductCatalog } from "@/components/product-catalog"
import { SupportSection } from "@/components/support-section"
import { WhatsAppFloat } from "@/components/whatsapp-float"
import { Footer } from "@/components/footer"
import { LocationSection } from "@/components/location-section"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <ProductCatalog />
      <SupportSection />
      <LocationSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  )
}
