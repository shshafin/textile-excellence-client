"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import { Briefcase, Users, TrendingUp, Heart } from "lucide-react"

export default function CareersPage() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const benefits = [
    {
      icon: Heart,
      title: "Health & Wellness",
      description: "Comprehensive health insurance and wellness programs",
    },
    {
      icon: TrendingUp,
      title: "Career Growth",
      description: "Continuous learning and professional development opportunities",
    },
    {
      icon: Users,
      title: "Team Culture",
      description: "Collaborative environment with diverse, talented professionals",
    },
    {
      icon: Briefcase,
      title: "Competitive Pay",
      description: "Industry-leading salaries and performance bonuses",
    },
  ]

  const jobs = [
    {
      title: "Senior Production Manager",
      department: "Manufacturing",
      location: "Headquarters",
      type: "Full-time",
      description: "Lead production operations and oversee quality standards",
    },
    {
      title: "Export Coordinator",
      department: "Sales & Export",
      location: "Headquarters",
      type: "Full-time",
      description: "Manage international shipments and client communications",
    },
    {
      title: "Quality Assurance Engineer",
      department: "Quality Control",
      location: "Headquarters",
      type: "Full-time",
      description: "Ensure product quality through testing and inspection",
    },
    {
      title: "Sustainability Officer",
      department: "Operations",
      location: "Headquarters",
      type: "Full-time",
      description: "Drive eco-friendly initiatives and sustainability programs",
    },
    {
      title: "Sales Executive",
      department: "Sales & Marketing",
      location: "Multiple Locations",
      type: "Full-time",
      description: "Build relationships with international clients and expand market reach",
    },
    {
      title: "R&D Technician",
      department: "Innovation",
      location: "Headquarters",
      type: "Full-time",
      description: "Support textile innovation and product development",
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
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Join Our Team</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Shape the future of textiles with a company that values innovation, quality, and sustainability
            </p>
          </motion.div>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Why Join Textile Excellence?</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Be part of a global leader in textile manufacturing with a commitment to excellence
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon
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
                  <h3 className="text-xl font-bold text-primary mb-3">{benefit.title}</h3>
                  <p className="text-text-secondary text-sm">{benefit.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section ref={ref} className="section-padding bg-neutral-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Open Positions</h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Explore exciting career opportunities across our organization
            </p>
          </motion.div>

          <div className="space-y-4">
            {jobs.map((job, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                whileHover={{ x: 10 }}
                className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow group cursor-pointer"
              >
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-primary mb-2 group-hover:text-primary-light transition-colors">
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-3 text-sm text-text-secondary">
                      <span className="flex items-center gap-1">
                        <Briefcase size={16} />
                        {job.department}
                      </span>
                      <span>•</span>
                      <span>{job.location}</span>
                      <span>•</span>
                      <span className="px-2 py-1 bg-primary/10 text-primary rounded text-xs font-semibold">
                        {job.type}
                      </span>
                    </div>
                    <p className="text-text-secondary mt-3">{job.description}</p>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-6 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors whitespace-nowrap"
                  >
                    Apply Now
                  </motion.button>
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
            <h2 className="text-4xl md:text-5xl font-bold">Don't see your role?</h2>
            <p className="text-lg text-gray-200 max-w-2xl mx-auto">
              Send us your resume and let us know how you can contribute to our mission
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-white text-primary font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Send Your Resume
            </motion.button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
