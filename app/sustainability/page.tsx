"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { Droplet, Leaf, Sun, Recycle } from "lucide-react"

export default function SustainabilityPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const initiatives = [
    {
      icon: Droplet,
      title: "Water Conservation",
      description: "Advanced water recycling systems reduce consumption by 60%",
      impact: "2M+ gallons saved annually",
      image: "/sustainability-water.jpg",
    },
    {
      icon: Leaf,
      title: "Organic Cotton",
      description: "Sourcing sustainable organic cotton from certified suppliers",
      impact: "100% organic in eco-line",
      image: "/sustainability-organic.jpg",
    },
    {
      icon: Sun,
      title: "Renewable Energy",
      description: "Solar panels power 40% of our manufacturing facilities",
      impact: "500+ kW solar capacity",
      image: "/sustainability-solar.jpg",
    },
    {
      icon: Recycle,
      title: "Waste Reduction",
      description: "Zero-waste manufacturing processes and textile recycling",
      impact: "95% waste recycled",
      image: "/sustainability-recycle.jpg",
    },
  ]

  const goals = [
    { year: "2025", target: "Carbon neutral operations" },
    { year: "2026", target: "100% renewable energy" },
    { year: "2027", target: "Zero water discharge" },
    { year: "2028", target: "Fully circular economy" },
  ]

  const certifications = [
    { name: "ISO 14001", description: "Environmental Management" },
    { name: "GOTS", description: "Global Organic Textile Standard" },
    { name: "OEKO-TEX", description: "Textile Safety & Sustainability" },
    { name: "B Corp", description: "Certified B Corporation" },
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
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Sustainability & Innovation</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Committed to environmental responsibility and sustainable textile manufacturing
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Initiatives */}
      <section ref={ref} className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Initiatives</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Comprehensive programs driving environmental and social impact
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {initiatives.map((initiative, i) => {
              const Icon = initiative.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  whileHover={{ y: -8 }}
                  className="group"
                >
                  <div className="relative overflow-hidden rounded-lg mb-4 h-48 bg-neutral-100">
                    <Image
                      src={initiative.image || "/placeholder.svg"}
                      alt={initiative.title}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                  <div className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-grow">
                        <h3 className="text-xl font-bold text-primary mb-2">{initiative.title}</h3>
                        <p className="text-sm text-text-secondary mb-3">{initiative.description}</p>
                        <p className="text-sm font-semibold text-green-600">{initiative.impact}</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="section-padding bg-gradient-to-r from-green-50 to-emerald-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Impact</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Measurable results from our sustainability initiatives
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: "2M+", label: "Gallons Water Saved", icon: "💧" },
              { metric: "500+", label: "kW Solar Capacity", icon: "☀️" },
              { metric: "95%", label: "Waste Recycled", icon: "♻️" },
              { metric: "40%", label: "Renewable Energy", icon: "⚡" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg border border-border text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl mb-3">{stat.icon}</div>
                <div className="text-3xl font-bold text-primary mb-2">{stat.metric}</div>
                <p className="text-text-secondary">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Roadmap</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">Ambitious targets for the next four years</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {goals.map((goal, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-gradient-to-br from-primary to-primary-light p-8 rounded-lg text-white text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl font-bold mb-3">{goal.year}</div>
                <p className="text-gray-100">{goal.target}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Recognized Standards</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Certified by leading international sustainability organizations
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white p-8 rounded-lg border border-border text-center hover:shadow-lg transition-shadow"
              >
                <div className="text-4xl font-bold text-primary mb-3">{cert.name}</div>
                <p className="text-text-secondary">{cert.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
