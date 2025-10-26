"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Zap, Globe, Leaf, Lightbulb } from "lucide-react"

export default function CapabilitiesSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const capabilities = [
    {
      icon: Zap,
      title: "Quality Manufacturing",
      description: "State-of-the-art facilities with ISO certifications ensuring premium textile production.",
    },
    {
      icon: Globe,
      title: "Global Export",
      description: "Reliable international shipping to 50+ countries with proven logistics expertise.",
    },
    {
      icon: Leaf,
      title: "Sustainability",
      description: "Eco-friendly processes including water recycling and organic cotton sourcing.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Continuous R&D for cutting-edge textile technologies and sustainable solutions.",
    },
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Key Strengths</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Delivering excellence through quality, innovation, and sustainable practices
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {capabilities.map((cap, i) => {
            const Icon = cap.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{cap.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{cap.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
