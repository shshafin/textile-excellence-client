"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"

export default function JourneyTimeline() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const milestones = [
    { year: "1995", title: "Founded", description: "Started as a small textile manufacturing unit" },
    { year: "2002", title: "ISO Certification", description: "Achieved ISO 9001 quality management certification" },
    { year: "2010", title: "Global Expansion", description: "Expanded operations to 25+ countries" },
    { year: "2018", title: "Sustainability Focus", description: "Implemented eco-friendly manufacturing processes" },
    { year: "2023", title: "Innovation Hub", description: "Launched advanced textile technology research center" },
    { year: "2025", title: "Market Leader", description: "Recognized as top textile exporter in the region" },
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Journey</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Three decades of growth, innovation, and commitment to excellence
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-accent" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {milestones.map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`flex items-center gap-8 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
              >
                {/* Content */}
                <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                    <div className="text-sm font-semibold text-primary mb-2">{milestone.year}</div>
                    <h3 className="text-xl font-bold text-primary mb-2">{milestone.title}</h3>
                    <p className="text-text-secondary">{milestone.description}</p>
                  </div>
                </div>

                {/* Timeline Dot */}
                <div className="hidden md:flex items-center justify-center">
                  <motion.div
                    className="w-4 h-4 bg-primary rounded-full border-4 border-background"
                    whileHover={{ scale: 1.5 }}
                  />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
