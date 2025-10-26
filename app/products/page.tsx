"use client"

import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"
import Image from "next/image"

export default function ProductsPage() {
  const [selectedCategory, setSelectedCategory] = useState("all")
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const categories = ["all", "fabrics", "denim", "yarn", "garments"]

  const products = [
    {
      id: 1,
      name: "Premium Cotton Fabric",
      category: "fabrics",
      material: "100% Organic Cotton",
      description: "Soft, breathable cotton fabric perfect for apparel and home textiles",
      image: "/premium-textile-fabrics.jpg",
      specs: ["Width: 58-60 inches", "Weight: 150-200 gsm", "Certifications: GOTS, OEKO-TEX"],
    },
    {
      id: 2,
      name: "Silk Blend Fabric",
      category: "fabrics",
      material: "80% Silk, 20% Cotton",
      description: "Luxurious silk blend with natural sheen and durability",
      image: "/premium-textile-fabrics.jpg",
      specs: ["Width: 54 inches", "Weight: 120 gsm", "Certifications: OEKO-TEX"],
    },
    {
      id: 3,
      name: "Classic Denim",
      category: "denim",
      material: "100% Cotton Twill",
      description: "Traditional denim with superior durability and fade resistance",
      image: "/denim-textile-fabric.jpg",
      specs: ["Width: 58 inches", "Weight: 12-14 oz", "Certifications: ISO 9001"],
    },
    {
      id: 4,
      name: "Stretch Denim",
      category: "denim",
      material: "98% Cotton, 2% Elastane",
      description: "Comfortable stretch denim with excellent recovery",
      image: "/denim-textile-fabric.jpg",
      specs: ["Width: 58 inches", "Weight: 11-13 oz", "Certifications: OEKO-TEX"],
    },
    {
      id: 5,
      name: "Merino Wool Yarn",
      category: "yarn",
      material: "100% Merino Wool",
      description: "Premium yarn for knitting and weaving applications",
      image: "/yarn-textile-products.jpg",
      specs: ["Weight: 50g per 100m", "Thickness: 2-ply", "Certifications: GOTS"],
    },
    {
      id: 6,
      name: "Cotton Blend Yarn",
      category: "yarn",
      material: "70% Cotton, 30% Polyester",
      description: "Versatile yarn combining comfort and durability",
      image: "/yarn-textile-products.jpg",
      specs: ["Weight: 100g per 200m", "Thickness: 4-ply", "Certifications: ISO 9001"],
    },
    {
      id: 7,
      name: "Casual T-Shirt",
      category: "garments",
      material: "100% Organic Cotton",
      description: "Comfortable everyday wear with premium finish",
      image: "/textile-garments-clothing.jpg",
      specs: ["Sizes: XS-XXL", "Colors: 12 options", "Certifications: GOTS"],
    },
    {
      id: 8,
      name: "Formal Shirt",
      category: "garments",
      material: "100% Cotton Poplin",
      description: "Professional formal wear with perfect drape",
      image: "/textile-garments-clothing.jpg",
      specs: ["Sizes: XS-XXL", "Colors: 8 options", "Certifications: OEKO-TEX"],
    },
  ]

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory)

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
            <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">Our Products</h1>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Comprehensive range of premium textile products for every application
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-background border-b border-border">
        <div className="container-custom">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? "bg-primary text-white"
                    : "bg-neutral-100 text-primary hover:bg-neutral-200"
                }`}
              >
                {cat.charAt(0).toUpperCase() + cat.slice(1)}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section ref={ref} className="section-padding bg-background">
        <div className="container-custom">
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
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
                <div className="bg-white p-6 rounded-lg border border-border hover:shadow-lg transition-shadow">
                  <div className="text-xs font-semibold text-accent-dark uppercase mb-2">{product.category}</div>
                  <h3 className="text-lg font-bold text-primary mb-2">{product.name}</h3>
                  <p className="text-sm text-text-secondary mb-3">{product.material}</p>
                  <p className="text-sm text-text-secondary mb-4 line-clamp-2">{product.description}</p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-full py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary-light transition-colors text-sm"
                  >
                    View Details
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>
    </div>
  )
}
