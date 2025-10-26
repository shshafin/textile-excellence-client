"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function BoardPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const directors = [
    {
      name: "Rajesh Kumar",
      title: "Chairman & CEO",
      bio: "30+ years in textile industry with expertise in global operations and strategic growth.",
      image: "/professional-man-1.jpg",
    },
    {
      name: "Priya Sharma",
      title: "Managing Director",
      bio: "Led expansion into 25+ countries. Expert in supply chain and export management.",
      image: "/professional-woman-1.jpg",
    },
    {
      name: "Amit Patel",
      title: "Director of Operations",
      bio: "Oversees manufacturing excellence and quality control across all facilities.",
      image: "/professional-man-2.png",
    },
    {
      name: "Neha Gupta",
      title: "Director of Sustainability",
      bio: "Pioneering eco-friendly initiatives and sustainable manufacturing practices.",
      image: "/professional-woman-2.png",
    },
    {
      name: "Vikram Singh",
      title: "Director of Innovation",
      bio: "Driving R&D and technological advancement in textile manufacturing.",
      image: "/professional-man-3.jpg",
    },
    {
      name: "Anjali Desai",
      title: "Director of Sales & Marketing",
      bio: "Building global brand presence and managing international client relationships.",
      image: "/professional-woman-3.png",
    },
  ]

  return (
    <div className="pt-20">
      <section className="section-padding bg-gradient-to-br from-background via-neutral-50 to-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Board of Directors</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Experienced leaders driving innovation and excellence in global textile manufacturing
            </p>
          </motion.div>
        </div>
      </section>

      <section ref={ref} className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {directors.map((director, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
                className="group cursor-pointer"
              >
                <div className="relative overflow-hidden rounded-lg mb-6 h-64 bg-neutral-200">
                  <Image
                    src={director.image || "/placeholder.svg"}
                    alt={director.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-bold text-primary mb-1">{director.name}</h3>
                  <p className="text-sm font-semibold text-accent-dark mb-3">{director.title}</p>
                  <p className="text-sm text-text-secondary leading-relaxed">{director.bio}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
