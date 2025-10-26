"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function ClientsPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const regions = [
    {
      name: "Europe",
      clients: 180,
      countries: 28,
      description: "Major markets in UK, Germany, France, and Scandinavia",
      flag: "🇪🇺",
    },
    {
      name: "North America",
      clients: 120,
      countries: 3,
      description: "Strong presence in USA and Canada",
      flag: "🇺🇸",
    },
    {
      name: "Middle East",
      clients: 95,
      countries: 12,
      description: "Growing partnerships across GCC countries",
      flag: "🇸🇦",
    },
    {
      name: "Asia Pacific",
      clients: 105,
      countries: 8,
      description: "Expanding operations in India, China, and Southeast Asia",
      flag: "🇮🇳",
    },
  ]

  const testimonials = [
    {
      quote:
        "Textile Excellence has been our trusted partner for over a decade. Their consistency in quality and reliability is unmatched.",
      author: "Global Fashion Brand",
      role: "Procurement Director",
    },
    {
      quote: "Outstanding customer service and competitive pricing. They understand our market needs perfectly.",
      author: "International Retailer",
      role: "Supply Chain Manager",
    },
    {
      quote: "Their commitment to sustainability aligns perfectly with our brand values. Highly recommended!",
      author: "Eco-Conscious Apparel Company",
      role: "CEO",
    },
    {
      quote: "Exceptional quality control and on-time delivery. They've helped us scale our business significantly.",
      author: "Emerging Fashion Label",
      role: "Founder",
    },
  ]

  return (
    <div className="pt-20">
      {/* Header */}
      <section className="section-padding bg-gradient-to-br from-background via-neutral-50 to-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Our Global Clients</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Trusted by leading brands and retailers across the world
            </p>
          </motion.div>
        </div>
      </section>

      {/* Regional Overview */}
      <section ref={ref} className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Global Presence</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Serving clients across all major markets with localized support
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {regions.map((region, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <div className="text-5xl mb-4">{region.flag}</div>
                <h3 className="text-2xl font-bold text-primary mb-2">{region.name}</h3>
                <div className="space-y-3 mb-4">
                  <div>
                    <p className="text-sm text-text-secondary">Active Clients</p>
                    <p className="text-3xl font-bold text-accent-dark">{region.clients}+</p>
                  </div>
                  <div>
                    <p className="text-sm text-text-secondary">Countries</p>
                    <p className="text-2xl font-bold text-primary">{region.countries}</p>
                  </div>
                </div>
                <p className="text-sm text-text-secondary">{region.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="bg-gradient-to-r from-primary to-primary-light p-12 rounded-lg text-white mb-16"
          >
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-4xl font-bold mb-2">500+</div>
                <p className="text-gray-200">Global Clients</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">50+</div>
                <p className="text-gray-200">Countries Served</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">28+</div>
                <p className="text-gray-200">Years Experience</p>
              </div>
              <div>
                <div className="text-4xl font-bold mb-2">99%</div>
                <p className="text-gray-200">Satisfaction Rate</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Client Testimonials</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              What our valued clients say about working with us
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <span key={j} className="text-yellow-400">
                      ★
                    </span>
                  ))}
                </div>
                <p className="text-text-secondary italic mb-6">"{testimonial.quote}"</p>
                <div className="border-t border-border pt-4">
                  <p className="font-semibold text-primary">{testimonial.author}</p>
                  <p className="text-sm text-text-secondary">{testimonial.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-primary text-white">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl md:text-5xl font-bold">Join Our Growing Network</h2>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Become part of a global community of satisfied clients and partners
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Get in Touch
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
