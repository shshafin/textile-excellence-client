"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Leaf, Droplet, Sun, Recycle } from "lucide-react"

export default function SustainabilitySection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const initiatives = [
    {
      icon: Droplet,
      title: "Water Conservation",
      description: "Advanced water recycling systems reduce consumption by 60%",
    },
    {
      icon: Leaf,
      title: "Organic Cotton",
      description: "Sourcing sustainable organic cotton from certified suppliers",
    },
    {
      icon: Sun,
      title: "Renewable Energy",
      description: "Solar panels power 40% of our manufacturing facilities",
    },
    {
      icon: Recycle,
      title: "Waste Reduction",
      description: "Zero-waste manufacturing processes and textile recycling programs",
    },
  ]

  return (
    <section ref={ref} className="section-padding bg-background">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Sustainability & Innovation</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Committed to eco-friendly practices and responsible manufacturing
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {initiatives.map((initiative, i) => {
            const Icon = initiative.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-primary mb-2">{initiative.title}</h3>
                <p className="text-sm text-text-secondary">{initiative.description}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Sustainability Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="bg-gradient-to-r from-primary to-primary-light p-12 rounded-lg text-white"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">60%</div>
              <p className="text-gray-200">Water Reduction</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">40%</div>
              <p className="text-gray-200">Renewable Energy</p>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <p className="text-gray-200">Waste Recycled</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
