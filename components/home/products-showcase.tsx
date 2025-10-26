"use client"

import { useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function ProductsShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const products = [
    {
      name: "Premium Fabrics",
      description: "High-quality woven and knitted fabrics for fashion and home textiles",
      image: "/premium-textile-fabrics.jpg",
    },
    {
      name: "Denim Collection",
      description: "Durable denim fabrics with innovative finishes and sustainable options",
      image: "/denim-textile-fabric.jpg",
    },
    {
      name: "Yarn Products",
      description: "Specialty yarns for knitting, weaving, and industrial applications",
      image: "/yarn-textile-products.jpg",
    },
    {
      name: "Garments",
      description: "Ready-to-wear garments manufactured with precision and quality control",
      image: "/textile-garments-clothing.jpg",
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
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">Our Product Range</h2>
          <p className="text-lg text-text-secondary max-w-2xl mx-auto">
            Comprehensive selection of premium textile products for every need
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-lg mb-4 h-48 bg-neutral-100">
                <Image
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{product.name}</h3>
              <p className="text-sm text-text-secondary">{product.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
