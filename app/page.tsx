import HeroSection from "@/components/home/hero-section"
import CapabilitiesSection from "@/components/home/capabilities-section"
import ProductsShowcase from "@/components/home/products-showcase"
import GlobalPresence from "@/components/home/global-presence"
import CTASection from "@/components/home/cta-section"

export default function Home() {
  return (
    <div className="pt-20">
      <HeroSection />
      <CapabilitiesSection />
      <ProductsShowcase />
      <GlobalPresence />
      <CTASection />
    </div>
  )
}
