"use client"
import { motion } from 'framer-motion';
import Head from 'next/head';

export default function About() {
  const fadeIn = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: 0.8 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const slideUp = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <>
      <Head>
        <title>About Manswear Hub | Premium Menswear</title>
        <meta name="description" content="Learn more about Manswear Hub and our commitment to premium menswear." />
      </Head>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeIn}
        className="min-h-screen bg-gradient-to-br from-amber-50 to-stone-200 py-12 px-4 sm:px-6 lg:px-8 pt-30"
      >
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <motion.div
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h1
              variants={slideUp}
              className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 bg-clip-text text-transparent bg-gradient-to-r from-amber-700 to-stone-800"
            >
              About Manswear Hub
            </motion.h1>
            <motion.p
              variants={slideUp}
              className="text-xl text-stone-700 max-w-3xl mx-auto"
            >
              Discover our destination for modern menswear essentials, designed with premium fabrics and timeless style.
            </motion.p>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            variants={staggerContainer}
            className="bg-stone-100 rounded-3xl shadow-xl overflow-hidden mb-16 border border-stone-300"
          >
            <div className="md:flex">
              <motion.div
                variants={slideUp}
                className="md:w-1/2 p-8 md:p-12 bg-gradient-to-br from-amber-800 to-stone-700 flex items-center"
              >
                <div>
                  <h2 className="text-3xl font-bold text-amber-100 mb-4">Our Mission</h2>
                  <p className="text-stone-200 text-lg">
                    To create menswear that blends effortless style with premium craftsmanship so every outfit feels intentional.
                  </p>
                </div>
              </motion.div>
              <motion.div
                variants={slideUp}
                className="md:w-1/2 p-8 md:p-12"
              >
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-amber-200 p-3 rounded-full">
                      <svg className="h-6 w-6 text-amber-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-stone-900">Premium Craftsmanship</h3>
                      <p className="mt-1 text-stone-600">
                        Every piece is crafted with attention to detail using the finest materials available.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-stone-300 p-3 rounded-full">
                      <svg className="h-6 w-6 text-stone-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-stone-900">Timeless Design</h3>
                      <p className="mt-1 text-stone-600">
                        Classic styles that transcend trends, designed to last season after season.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-amber-100 p-3 rounded-full">
                      <svg className="h-6 w-6 text-amber-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-stone-900">Sustainable Practices</h3>
                      <p className="mt-1 text-stone-600">
                        Committed to ethical sourcing and environmentally conscious manufacturing.
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Features Section */}
          <motion.div
            variants={staggerContainer}
            className="mb-16"
          >
            <motion.h2
              variants={slideUp}
              className="text-3xl font-bold text-center text-stone-900 mb-12"
            >
              Why Choose Manswear Hub?
            </motion.h2>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  title: "Premium Fabrics",
                  description: "We source the finest materials from around the world for unmatched quality and comfort.",
                  icon: "🧵"
                },
                {
                  title: "Expert Tailoring",
                  description: "Every garment is precisely cut and sewn by skilled craftsmen for the perfect fit.",
                  icon: "✂️"
                },
                {
                  title: "Versatile Collections",
                  description: "From boardroom to weekend, our pieces work seamlessly across every occasion.",
                  icon: "👔"
                },
                {
                  title: "Attention to Detail",
                  description: "Hand-finished touches and thoughtful details that set our clothing apart.",
                  icon: "🔍"
                },
                {
                  title: "Heritage Quality",
                  description: "Built on traditional techniques with modern innovations for lasting durability.",
                  icon: "🏛️"
                },
                {
                  title: "Personal Service",
                  description: "Dedicated style advisors to help you build the perfect wardrobe.",
                  icon: "🤝"
                }
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  variants={slideUp}
                  whileHover={{ y: -5 }}
                  className="bg-stone-100 p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-stone-300"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-stone-900 mb-3">{feature.title}</h3>
                  <p className="text-stone-600">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

         
          {/* CTA Section */}
          <motion.div
            variants={staggerContainer}
            className="bg-gradient-to-r from-amber-800 to-stone-700 rounded-3xl p-8 md:p-12 text-center"
          >
            <motion.h2
              variants={slideUp}
              className="text-3xl font-bold text-amber-100 mb-4"
            >
              Ready to Upgrade Your Wardrobe?
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-stone-200 text-xl mb-8 max-w-3xl mx-auto"
            >
              Join thousands of men already choosing Manswear Hub for polished, everyday style.
            </motion.p>
            <motion.div
              variants={slideUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="bg-amber-100 text-amber-900 font-bold px-8 py-3 rounded-full text-lg hover:bg-amber-50 transition-colors duration-300">
                Get Started Today
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}