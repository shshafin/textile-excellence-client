"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"
import { Zap, Users, Gauge, Cpu } from "lucide-react"

export default function ManufacturingPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const facilities = [
    {
      name: "Spinning Mill",
      capacity: "500 tons/month",
      description: "State-of-the-art spinning facility with latest machinery",
      image: "/manufacturing-spinning.jpg",
    },
    {
      name: "Weaving Unit",
      capacity: "1000 looms",
      description: "Advanced weaving technology for diverse fabric types",
      image: "/manufacturing-weaving.jpg",
    },
    {
      name: "Dyeing & Finishing",
      capacity: "800 tons/month",
      description: "Eco-friendly dyeing with water recycling systems",
      image: "/manufacturing-dyeing.jpg",
    },
    {
      name: "Quality Control Lab",
      capacity: "24/7 Testing",
      description: "Advanced testing equipment for quality assurance",
      image: "/manufacturing-lab.jpg",
    },
  ]

  const workflow = [
    { step: "Raw Material", description: "Sourcing premium cotton and fibers" },
    { step: "Spinning", description: "Converting fibers into yarn" },
    { step: "Weaving", description: "Creating fabric from yarn" },
    { step: "Dyeing", description: "Applying colors with eco-friendly dyes" },
    { step: "Finishing", description: "Final treatments and quality checks" },
    { step: "Packaging", description: "Preparing for global shipment" },
  ]

  const stats = [
    { number: "5000+", label: "Skilled Workforce" },
    { number: "50+", label: "Production Lines" },
    { number: "ISO 9001", label: "Certified" },
    { number: "24/7", label: "Operations" },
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
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Manufacturing Excellence</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              State-of-the-art facilities and cutting-edge technology for premium textile production
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-primary text-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-bold mb-2">{stat.number}</div>
                <p className="text-gray-200 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section ref={ref} className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Facilities</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Comprehensive infrastructure for complete textile production
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-lg mb-4 h-64 bg-neutral-100">
                  <Image
                    src={facility.image || "/placeholder.svg"}
                    alt={facility.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                  <h3 className="text-2xl font-bold text-primary mb-2">{facility.name}</h3>
                  <p className="text-sm font-semibold text-accent-dark mb-3">{facility.capacity}</p>
                  <p className="text-text-secondary">{facility.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Production Workflow */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Production Workflow</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              From raw materials to finished products - our comprehensive process
            </p>
          </motion.div>

          <div className="relative">
            {/* Desktop Flow */}
            <div className="hidden lg:grid grid-cols-6 gap-4 mb-8">
              {workflow.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="relative"
                >
                  <div className="bg-white p-6 rounded-lg border-2 border-primary text-center">
                    <div className="text-3xl font-bold text-primary mb-2">{i + 1}</div>
                    <h3 className="font-bold text-primary mb-2">{item.step}</h3>
                    <p className="text-sm text-text-secondary">{item.description}</p>
                  </div>
                  {i < workflow.length - 1 && (
                    <div className="absolute top-1/2 -right-2 w-4 h-0.5 bg-primary transform -translate-y-1/2" />
                  )}
                </motion.div>
              ))}
            </div>

            {/* Mobile Flow */}
            <div className="lg:hidden space-y-4">
              {workflow.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-primary text-white font-bold">
                      {i + 1}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="font-bold text-primary">{item.step}</h3>
                    <p className="text-sm text-text-secondary">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Technology & Innovation */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Technology & Innovation</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Leveraging cutting-edge technology for superior quality and efficiency
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Cpu,
                title: "AI-Powered Quality",
                description: "Machine learning algorithms for defect detection",
              },
              {
                icon: Zap,
                title: "Energy Efficient",
                description: "Advanced systems reducing energy consumption by 35%",
              },
              {
                icon: Gauge,
                title: "Precision Control",
                description: "Real-time monitoring of all production parameters",
              },
              {
                icon: Users,
                title: "Skilled Team",
                description: "Continuous training and development programs",
              },
            ].map((tech, i) => {
              const Icon = tech.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -10 }}
                  className="bg-white p-8 rounded-lg border border-border hover:shadow-lg transition-shadow text-center"
                >
                  <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-primary mb-2">{tech.title}</h3>
                  <p className="text-sm text-text-secondary">{tech.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
