"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Users } from "lucide-react"

export default function GlobalPresence() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const regions = [
    { name: "Europe", clients: "180+", flag: "🇪🇺" },
    { name: "North America", clients: "120+", flag: "🇺🇸" },
    { name: "Middle East", clients: "95+", flag: "🇸🇦" },
    { name: "Asia Pacific", clients: "105+", flag: "🇮🇳" },
  ]

  return (
    <section ref={ref} className="section-padding bg-neutral-50">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Trusted Worldwide</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Serving international buyers across all continents with consistent quality
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {regions.map((region, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="bg-white p-8 rounded-lg border border-border text-center hover:shadow-lg transition-shadow"
            >
              <div className="text-5xl mb-4">{region.flag}</div>
              <h3 className="text-xl font-bold text-primary mb-2">{region.name}</h3>
              <p className="text-2xl font-bold text-accent-dark">{region.clients}</p>
              <p className="text-sm text-text-secondary mt-2">Active Clients</p>
            </motion.div>
          ))}
        </div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-white p-8 md:p-12 rounded-lg border border-border"
        >
          <div className="flex items-center gap-4 mb-6">
            <Users className="w-8 h-8 text-primary" />
            <h3 className="text-2xl font-bold text-primary">Client Testimonials</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                quote: "Exceptional quality and reliability. They've been our trusted partner for 10 years.",
                author: "Global Fashion Brand",
              },
              {
                quote: "Outstanding customer service and consistent delivery. Highly recommended!",
                author: "International Retailer",
              },
            ].map((testimonial, i) => (
              <div key={i} className="border-l-4 border-primary pl-6">
                <p className="text-text-secondary italic mb-4">"{testimonial.quote}"</p>
                <p className="font-semibold text-primary">{testimonial.author}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
