"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Award } from "lucide-react"

export default function CertificationsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const certifications = [
    { name: "ISO 9001", description: "Quality Management System" },
    { name: "ISO 14001", description: "Environmental Management" },
    { name: "OEKO-TEX", description: "Textile Safety Standard" },
    { name: "GOTS", description: "Organic Textile Standard" },
    { name: "SA 8000", description: "Social Accountability" },
    { name: "BSCI", description: "Business Social Compliance" },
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Certifications & Standards</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Recognized by international bodies for quality and compliance
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
              className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow flex items-center gap-4"
            >
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="font-bold text-primary">{cert.name}</h3>
                <p className="text-sm text-text-secondary">{cert.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
