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
        className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 pt-30 relative overflow-hidden"
      >
        {/* ========== BACKGROUND IMAGE WITH SHADOW OVERLAY ========== */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-fixed"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')`,
            filter: 'brightness(0.7) saturate(1.1)',
          }}
        />
        {/* Shadow overlay - creates depth and improves readability */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/20 to-black/40"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.6) 100%)',
          }}
        />
        {/* Soft vignette shadow */}
        <div
          className="absolute inset-0"
          style={{
            background: 'radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,0.3) 100%)',
          }}
        />

        {/* Decorative floating clouds - natural sky elements */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <div className="absolute top-10 left-10 text-6xl opacity-30 animate-float" style={{ animationDuration: '15s' }}>☁️</div>
          <div className="absolute top-1/3 right-20 text-8xl opacity-20 animate-float" style={{ animationDuration: '20s', animationDelay: '3s' }}>☁️</div>
          <div className="absolute bottom-20 left-1/4 text-7xl opacity-15 animate-float" style={{ animationDuration: '18s', animationDelay: '6s' }}>☁️</div>
          <div className="absolute top-2/3 left-5 text-5xl opacity-25 animate-float" style={{ animationDuration: '12s', animationDelay: '2s' }}>☁️</div>
          <div className="absolute bottom-10 right-10 text-6xl opacity-20 animate-float" style={{ animationDuration: '22s', animationDelay: '4s' }}>☁️</div>
          {/* Soft sun glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-yellow-200/20 to-transparent rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Hero Section */}
          <motion.div
            variants={staggerContainer}
            className="text-center mb-16"
          >
            <motion.h1
              variants={slideUp}
              className="text-4xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg"
            >
              About Manswear Hub
            </motion.h1>
            <motion.p
              variants={slideUp}
              className="text-xl text-white/90 max-w-3xl mx-auto drop-shadow"
            >
              Discover our destination for modern menswear essentials, designed with premium fabrics and timeless style.
            </motion.p>
          </motion.div>

          {/* Mission Section */}
          <motion.div
            variants={staggerContainer}
            className="bg-white/80 backdrop-blur-md rounded-3xl shadow-2xl overflow-hidden mb-16 border border-white/30"
          >
            <div className="md:flex">
              <motion.div
                variants={slideUp}
                className="md:w-1/2 p-8 md:p-12 bg-gradient-to-br from-sky-700/90 to-blue-800/90 flex items-center"
              >
                <div>
                  <h2 className="text-3xl font-bold text-sky-100 mb-4">Our Mission</h2>
                  <p className="text-sky-200 text-lg">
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
                    <div className="flex-shrink-0 bg-sky-200 p-3 rounded-full">
                      <svg className="h-6 w-6 text-sky-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-sky-900">Premium Craftsmanship</h3>
                      <p className="mt-1 text-sky-700">
                        Every piece is crafted with attention to detail using the finest materials available.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-blue-200 p-3 rounded-full">
                      <svg className="h-6 w-6 text-blue-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-sky-900">Timeless Design</h3>
                      <p className="mt-1 text-sky-700">
                        Classic styles that transcend trends, designed to last season after season.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="flex-shrink-0 bg-sky-100 p-3 rounded-full">
                      <svg className="h-6 w-6 text-sky-700" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                      </svg>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-sky-900">Sustainable Practices</h3>
                      <p className="mt-1 text-sky-700">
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
              className="text-3xl font-bold text-center text-white drop-shadow-lg mb-12"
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
                  className="bg-white/80 backdrop-blur-md p-8 rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 border border-white/30"
                >
                  <div className="text-4xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-semibold text-sky-900 mb-3">{feature.title}</h3>
                  <p className="text-sky-700">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* CTA Section */}
          <motion.div
            variants={staggerContainer}
            className="bg-gradient-to-r from-sky-600/90 to-blue-700/90 backdrop-blur-sm rounded-3xl p-8 md:p-12 text-center border border-white/30 shadow-2xl"
          >
            <motion.h2
              variants={slideUp}
              className="text-3xl font-bold text-white mb-4 drop-shadow"
            >
              Ready to Upgrade Your Wardrobe?
            </motion.h2>
            <motion.p
              variants={slideUp}
              className="text-white/90 text-xl mb-8 max-w-3xl mx-auto"
            >
              Join thousands of men already choosing Manswear Hub for polished, everyday style.
            </motion.p>
            <motion.div
              variants={slideUp}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="bg-white text-sky-800 font-bold px-8 py-3 rounded-full text-lg hover:bg-sky-50 transition-colors duration-300 shadow-lg">
                Get Started Today
              </button>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>

      <style jsx global>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float {
          animation: float ease-in-out infinite;
        }
      `}</style>
    </>
  );
}