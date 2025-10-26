import JourneyTimeline from "@/components/about/journey-timeline"
import ValuesGrid from "@/components/about/values-grid"
import SustainabilitySection from "@/components/about/sustainability-section"
import CertificationsSection from "@/components/about/certifications-section"

export default function AboutPage() {
  return (
    <div className="pt-20">
      <CompanyOverview />
      <JourneyTimeline />
      <ValuesGrid />
      <SustainabilitySection />
      <CertificationsSection />
    </div>
  )
}

function CompanyOverview() {
  return (
    <section className="section-padding bg-gradient-to-br from-background via-neutral-50 to-background">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">Our Story</h1>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              Founded in 1995, Textile Excellence has grown from a small manufacturing unit to a global leader in
              premium textile production and export. Our journey is built on unwavering commitment to quality,
              innovation, and sustainable practices.
            </p>
            <p className="text-lg text-text-secondary mb-6 leading-relaxed">
              Today, we serve over 500 clients across 50+ countries, delivering exceptional textile products that meet
              the highest international standards. Our state-of-the-art facilities and dedicated team ensure every
              product reflects our commitment to excellence.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">Mission</h3>
                  <p className="text-text-secondary">
                    To deliver premium textile solutions that exceed expectations globally.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-2 h-2 bg-primary rounded-full" />
                </div>
                <div>
                  <h3 className="font-semibold text-primary">Vision</h3>
                  <p className="text-text-secondary">
                    To be the most trusted textile partner for international buyers worldwide.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="relative h-96 bg-neutral-200 rounded-lg overflow-hidden">
            <img src="/textile-factory-modern.jpg" alt="Textile factory" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </section>
  )
}
