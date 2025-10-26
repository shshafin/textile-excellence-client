"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Heart, Zap, Shield, Users } from "lucide-react"

export default function ValuesGrid() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const values = [
    {
      icon: Heart,
      title: "Quality First",
      description: "Every product undergoes rigorous quality control to ensure excellence.",
    },
    {
      icon: Zap,
      title: "Innovation",
      description: "Continuous investment in technology and research for better solutions.",
    },
    {
      icon: Shield,
      title: "Integrity",
      description: "Transparent practices and ethical business conduct in all dealings.",
    },
    {
      icon: Users,
      title: "Partnership",
      description: "Building long-term relationships based on trust and mutual success.",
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Core Values</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Principles that guide every decision and action we take
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((value, i) => {
            const Icon = value.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
