"use client"
import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from '@/src/components/Navbar';

const HomePage = () => {
  const router = useRouter();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll();

  // Parallax effects
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.3]);

  // Mouse parallax effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Floating leaves generation
  const leaves = Array.from({ length: 25 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 15 + Math.random() * 25,
    duration: 10 + Math.random() * 20,
    delay: Math.random() * 10,
    rotation: Math.random() * 360,
    type: ['🍃', '🌿', '🍂', '🌱'][Math.floor(Math.random() * 4)]
  }));

  // Featured products
  const products = [
    {
      _id: '1',
      name: 'Premium Leather Jacket',
      brand: 'URBAN WEAR',
      price: 8999.00,
      images: ['/premium leaather jacket.jpg'],
      description: 'Handcrafted genuine leather jacket with quilted lining and vintage brass zippers.'
    },
    {
      _id: '2',
      name: 'Slim Fit Blazer',
      brand: 'URBAN WEAR',
      price: 6499.00,
      images: ['/q.avif'],
      description: 'Modern tailored blazer in stretch wool blend with notch lapel and premium buttons.'
    },
    {
      _id: '3',
      name: 'Street Style Hoodie',
      brand: 'URBAN WEAR',
      price: 3299.00,
      images: ['/shopping.webp'],
      description: 'Oversized cotton hoodie with bold graphic print and kangaroo pocket.'
    },
    {
      _id: '4',
      name: 'Designer Denim Jeans',
      brand: 'URBAN WEAR',
      price: 4299.00,
      images: ['/shopping (1).webp'],
      description: 'Slim-fit distressed denim with custom wash and signature leather patch.'
    },
    {
      _id: '5',
      name: 'Classic Oxford Shirt',
      brand: 'URBAN WEAR',
      price: 2499.00,
      images: ['/download.webp'],
      description: 'Premium cotton oxford button-down with pearl buttons and crisp collar.'
    },
    {
      _id: '6',
      name: 'Urban Cargo Pants',
      brand: 'URBAN WEAR',
      price: 3799.00,
      images: ['/STASH_POCKET_JEANS_AI_LIFESTYLE_3.webp'],
      description: 'Tactical-style cargo pants with multiple pockets and adjustable waist tabs.'
    }
  ];

  return (
    <>
      <Navbar />
      <div
        ref={containerRef}
        className="min-h-screen relative overflow-hidden"
        style={{
          perspective: '1000px',
          fontFamily: "'Montserrat', 'Poppins', sans-serif",
        }}
      >
        {/* Google Fonts Import */}
        <style jsx global>{`
          @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@300;400;500;600;700;800;900&family=Poppins:wght@300;400;500;600;700;800;900&display=swap');
        `}</style>

        {/* ========== 4D NATURE ENVIRONMENT ========== */}
        <div className="fixed inset-0 pointer-events-none z-0" style={{ transformStyle: 'preserve-3d' }}>
          {/* Base Nature Background Image with Overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&q=80')`,
              filter: 'brightness(0.5) saturate(1.2)',
              transform: `translate3d(${mousePosition.x * 0.2}px, ${mousePosition.y * 0.2}px, -50px)`,
              transition: 'transform 0.3s ease-out'
            }}
          />

          {/* Layered Depth - Mountain silhouette overlay */}
          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=1920&q=80')`,
              backgroundPosition: 'bottom',
              transform: `translate3d(${-mousePosition.x * 0.5}px, ${-mousePosition.y * 0.3}px, -100px) scale(1.1)`,
              transition: 'transform 0.4s ease-out'
            }}
          />

          {/* Sun Rays Effect */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at ${50 + mousePosition.x * 0.3}% ${30 + mousePosition.y * 0.3}%, rgba(255, 215, 0, 0.15), transparent 70%)`,
              transform: `translateZ(-20px)`
            }}
          />

          {/* Soft Shadow Overlay - 4D Shadow */}
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse at ${50 + mousePosition.x * 0.5}% ${50 + mousePosition.y * 0.5}%, rgba(0,0,0,0) 40%, rgba(0,20,10,0.4) 100%)`,
              transform: `translate3d(${mousePosition.x * 0.8}px, ${mousePosition.y * 0.8}px, -30px)`,
              transition: 'transform 0.5s ease-out'
            }}
          />

          {/* Floating Leaves - 4D Elements */}
          {leaves.map((leaf) => (
            <motion.div
              key={leaf.id}
              className="absolute text-2xl"
              style={{
                left: `${leaf.x}%`,
                top: `${leaf.y}%`,
                fontSize: `${leaf.size}px`,
                transformStyle: 'preserve-3d',
                transform: `translate3d(${mousePosition.x * leaf.id * 0.02}px, ${mousePosition.y * leaf.id * 0.02}px, ${leaf.id * 2 - 50}px)`,
                transition: 'transform 0.3s ease-out'
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, 20, -10, 0],
                rotate: [0, leaf.rotation, leaf.rotation + 360],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: leaf.duration,
                repeat: Infinity,
                delay: leaf.delay,
                ease: "easeInOut"
              }}
            >
              {leaf.type}
            </motion.div>
          ))}

          {/* 3D Rotating Nature Orb */}
          <motion.div
            className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full opacity-20"
            style={{
              background: 'radial-gradient(circle, rgba(74, 120, 50, 0.3), transparent)',
              filter: 'blur(40px)',
              transform: `rotateX(${mousePosition.y * 0.2}deg) rotateY(${mousePosition.x * 0.2}deg) translateZ(-80px)`,
              transition: 'transform 0.5s ease-out'
            }}
            animate={{
              scale: [1, 1.3, 0.9, 1.2, 1],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />

          {/* 3D Rotating Ring - Nature Colors */}
          <motion.div
            className="absolute top-3/4 left-3/4 w-48 h-48 rounded-full border-2 opacity-10"
            style={{
              borderColor: 'rgba(184, 134, 65, 0.3)',
              transform: `rotateX(${45 - mousePosition.y * 0.2}deg) rotateY(${-mousePosition.x * 0.2}deg) translateZ(-40px)`,
              transition: 'transform 0.5s ease-out'
            }}
            animate={{
              rotateZ: [0, 360],
            }}
            transition={{
              duration: 30,
              repeat: Infinity,
              ease: "linear"
            }}
          />
        </div>

        {/* ========== CONTENT LAYER ========== */}
        <div className="relative z-10">
          {/* Hero Section with Nature Palette */}
          <motion.div
            style={{ scale: heroScale, opacity: heroOpacity }}
            className="relative w-full overflow-hidden pt-20"
          >
            {/* Text content with nature-inspired colors */}
            <div className="relative z-10 w-full py-20 sm:py-28 lg:py-36">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9, rotateX: -90 }}
                    animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                    transition={{ delay: 0.1, duration: 0.8, type: "spring" }}
                    className="inline-block mb-6 px-6 py-2 bg-emerald-600/20 backdrop-blur-md border border-emerald-500/30 rounded-full"
                  >
                    <span className="text-emerald-100 text-sm font-bold tracking-widest uppercase" style={{ fontFamily: "'Montserrat', sans-serif" }}>URBAN WEAR • New Collection 2024</span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: -50, rotateX: 45 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.2, duration: 0.8, type: "spring" }}
                    className="text-4xl tracking-tighter font-black text-white sm:text-5xl md:text-6xl lg:text-7xl"
                    style={{
                      textShadow: '0 10px 30px rgba(0,0,0,0.5)',
                      fontFamily: "'Montserrat', 'Poppins', sans-serif",
                      fontWeight: 900
                    }}
                  >
                    <span className="block bg-gradient-to-r from-emerald-300 via-emerald-200 to-amber-200 bg-clip-text text-transparent">
                      URBAN WEAR
                    </span>
                    <span className="block text-white mt-3 text-2xl sm:text-3xl md:text-4xl" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700 }}>
                      STYLISH MEN'S CLOTHING
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="mt-6 max-w-lg mx-auto text-lg text-gray-200 sm:text-xl md:mt-8 md:max-w-2xl"
                    style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 400 }}
                  >
                    Premium menswear that defines your style. From classic tailoring to street fashion, discover pieces that make a statement.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
                  >
                    <motion.button
                      whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(74, 120, 50, 0.4)" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push('/pages/products-page')}
                      className="group relative px-8 py-4 bg-gradient-to-r from-emerald-500 to-emerald-700 text-white font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 shadow-lg"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: '0.05em' }}
                    >
                      <span className="relative z-10">SHOP NEW ARRIVALS</span>
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => router.push('/pages/products-page')}
                      className="px-8 py-4 border-2 border-amber-400/50 text-white font-bold text-lg rounded-lg hover:border-amber-300 hover:text-amber-200 transition-all duration-300 backdrop-blur-sm"
                      style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: '0.05em' }}
                    >
                      EXPLORE COLLECTION
                    </motion.button>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Hero image overlay with nature tint */}
            <motion.div
              className="absolute inset-0 w-full h-full mix-blend-overlay opacity-20"
              style={{
                transform: `translate3d(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px, 0px)`,
                transition: 'transform 0.3s ease-out'
              }}
            >
              <Image
                src="/HeroPicture.png"
                alt="URBAN WEAR stylish men's clothing collection"
                fill
                className="object-cover"
                priority
                quality={100}
              />
            </motion.div>
          </motion.div>

          {/* Brand Marquee with Nature Colors */}
          <div className="relative bg-white/10 backdrop-blur-md border-y border-emerald-200/20 py-4 overflow-hidden">
            <div className="flex animate-marquee whitespace-nowrap">
              {[...Array(2)].map((_, setIndex) => (
                <div key={setIndex} className="flex">
                  {['URBAN WEAR', 'PREMIUM MENSWEAR', 'STREET STYLE', 'MODERN TAILORING', 'LUXURY BASICS', 'CONTEMPORARY FASHION'].map((brand, i) => (
                    <span key={`${setIndex}-${i}`} className="mx-8 text-2xl font-black text-white/50 hover:text-emerald-300 transition-colors duration-300 cursor-pointer" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}>
                      {brand}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Featured Products */}
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            {/* Floating gradients - nature colored */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-emerald-500/10 to-amber-500/10 rounded-full blur-3xl" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="relative z-10"
            >
              <div className="text-center mb-16">
                <motion.div
                  initial={{ scale: 0.9, opacity: 0, rotateX: -90 }}
                  animate={{ scale: 1, opacity: 1, rotateX: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
                  className="inline-block mb-4"
                >
                  <span className="text-emerald-300 text-sm font-semibold tracking-[0.3em] uppercase bg-emerald-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-500/30" style={{ fontFamily: "'Montserrat', sans-serif" }}>
                    URBAN WEAR
                  </span>
                </motion.div>
                <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}>
                  LATEST COLLECTION
                </h2>
                <p className="mt-6 max-w-2xl text-lg text-gray-300 mx-auto" style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 400 }}>
                  Curated menswear that completes your wardrobe. Bold designs, premium fabrics, impeccable fits.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {products.map((product, index) => (
                  <motion.div
                    key={product._id}
                    initial={{ opacity: 0, y: 50, rotateX: 45 }}
                    animate={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: 0.1 * index, duration: 0.8, type: "spring" }}
                    whileHover={{
                      y: -10,
                      rotateX: 5,
                      rotateY: 5,
                      boxShadow: "0 30px 60px rgba(74, 120, 50, 0.3)"
                    }}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `perspective(1000px) rotateX(${mousePosition.y * 0.05}deg) rotateY(${mousePosition.x * 0.05}deg)`,
                      transition: 'transform 0.3s ease-out'
                    }}
                    className="group relative bg-white/10 backdrop-blur-md rounded-2xl overflow-hidden shadow-xl transition-all duration-500 cursor-pointer border border-white/10 hover:border-emerald-400/50"
                    onClick={() => router.push(`/pages/products-page`)}
                  >
                    <div className="aspect-[3/4] w-full relative overflow-hidden">
                      {/* Floating gradient behind product image */}
                      <motion.div
                        animate={{
                          scale: [1, 1.15, 1],
                          rotate: [0, 5, -5, 0],
                          opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                          duration: 6,
                          repeat: Infinity,
                          ease: "easeInOut",
                          delay: index * 0.5
                        }}
                        className="absolute -inset-4 bg-gradient-to-br from-emerald-500/30 via-amber-500/20 to-transparent rounded-full blur-xl"
                      />

                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover relative z-10 group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      />

                      {/* Hover overlay */}
                      <div className="absolute inset-0 z-20 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                        <p className="text-white text-sm font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-500" style={{ fontFamily: "'Poppins', sans-serif" }}>
                          {product.description}
                        </p>
                      </div>

                      {/* Badge */}
                      <div className="absolute top-4 left-4 z-20">
                        <motion.div
                          whileHover={{ scale: 1.1, rotateZ: 5 }}
                          className="bg-gradient-to-r from-emerald-500 to-emerald-600 px-3 py-1 rounded-full shadow-lg"
                          style={{ transform: 'translateZ(20px)' }}
                        >
                          <span className="text-white text-xs font-bold tracking-wider" style={{ fontFamily: "'Montserrat', sans-serif" }}>NEW</span>
                        </motion.div>
                      </div>

                      {/* Quick Actions */}
                      <div className="absolute top-4 right-4 z-20 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.button
                          whileHover={{ scale: 1.2, rotate: 15 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => e.stopPropagation()}
                          className="w-10 h-10 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-white/30 transition-colors border border-white/20"
                        >
                          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                          </svg>
                        </motion.button>
                      </div>
                    </div>

                    <div className="p-6 relative z-10 bg-black/30 backdrop-blur-sm" style={{ transform: 'translateZ(10px)' }}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3 className="text-lg font-bold text-white mb-1 group-hover:text-emerald-300 transition-colors duration-300" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}>
                            {product.name}
                          </h3>
                          <p className="text-sm text-gray-400 font-medium tracking-wider" style={{ fontFamily: "'Poppins', sans-serif" }}>{product.brand}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <p className="text-xl font-black text-white" style={{ fontFamily: "'Montserrat', sans-serif" }}>₹{product.price.toLocaleString()}</p>
                        <motion.button
                          whileHover={{ scale: 1.1, rotate: 15 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => e.stopPropagation()}
                          className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-emerald-700 rounded-full flex items-center justify-center hover:from-emerald-600 hover:to-emerald-800 transition-colors duration-300 shadow-lg"
                          style={{ transform: 'translateZ(15px)' }}
                        >
                          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                          </svg>
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-16 text-center">
                <motion.button
                  whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(74, 120, 50, 0.4)" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => router.push('/pages/products-page')}
                  className="group relative inline-flex items-center px-10 py-5 bg-white/10 backdrop-blur-md border-2 border-emerald-400/30 text-emerald-300 font-bold text-lg tracking-wider hover:text-white transition-colors duration-300 overflow-hidden rounded-lg"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}
                >
                  <span className="relative z-10">VIEW ALL PRODUCTS</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-600 to-amber-600 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
                  <svg xmlns="http://www.w3.org/2000/svg" className="relative z-10 ml-4 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Features Section */}
          <div className="relative py-20 border-t border-white/5">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-emerald-900/5 to-amber-800/5" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
              <div className="text-center mb-16">
                <span className="text-emerald-300 text-sm font-semibold tracking-[0.3em] uppercase bg-emerald-500/20 backdrop-blur-sm px-4 py-2 rounded-full border border-emerald-500/30" style={{ fontFamily: "'Montserrat', sans-serif" }}>URBAN WEAR</span>
                <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}>
                  WHY CHOOSE URBAN WEAR
                </h2>
                <p className="mt-6 max-w-2xl text-lg text-gray-300 mx-auto" style={{ fontFamily: "'Poppins', sans-serif" }}>
                  We don't just make clothes. We craft confidence. Premium menswear for the modern gentleman.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                {[
                  {
                    name: 'Premium Fabrics',
                    description: 'Sourced from the finest mills worldwide. Every garment uses carefully selected materials for unmatched comfort.',
                    icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
                  },
                  {
                    name: 'Modern Tailoring',
                    description: 'Contemporary fits that flatter every body type. From slim to relaxed, find your perfect silhouette.',
                    icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
                  },
                  {
                    name: 'Style Guarantee',
                    description: 'Not satisfied with your look? Return within 30 days. We stand behind every piece we create.',
                    icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
                  },
                ].map((feature, index) => (
                  <motion.div
                    key={feature.name}
                    initial={{ opacity: 0, x: -50, rotateY: 45 }}
                    animate={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{ delay: 0.2 * index, duration: 0.8, type: "spring" }}
                    whileHover={{
                      y: -10,
                      rotateX: 5,
                      boxShadow: "0 30px 60px rgba(74, 120, 50, 0.2)"
                    }}
                    style={{
                      transformStyle: 'preserve-3d',
                      transform: `perspective(1000px) rotateX(${mousePosition.y * 0.03}deg) rotateY(${mousePosition.x * 0.03}deg)`,
                      transition: 'transform 0.3s ease-out'
                    }}
                    className="group relative bg-white/5 backdrop-blur-md p-8 rounded-2xl border border-white/10 hover:border-emerald-400/30 transition-all duration-500 shadow-xl"
                  >
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-emerald-500 to-amber-500 rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />

                    <div className="flex items-center justify-center w-14 h-14 bg-emerald-500/10 mb-6 rounded-xl group-hover:bg-emerald-500/20 transition-colors"
                      style={{ transform: 'translateZ(20px)' }}>
                      <svg className="h-7 w-7 text-emerald-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                      </svg>
                    </div>

                    <h3 className="text-xl font-bold text-white mb-3" style={{ transform: 'translateZ(15px)', fontFamily: "'Montserrat', sans-serif", fontWeight: 700 }}>{feature.name}</h3>
                    <p className="text-gray-400 leading-relaxed" style={{ fontFamily: "'Poppins', sans-serif" }}>{feature.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter Section */}
          <div className="relative py-20 border-t border-white/5">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="text-3xl font-black text-white sm:text-4xl"
                style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}
              >
                JOIN THE URBAN WEAR COMMUNITY
              </motion.h2>
              <p className="mt-4 text-gray-300" style={{ fontFamily: "'Poppins', sans-serif" }}>Get early access to new collections, exclusive offers, and 10% off your first order.</p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="mt-8 flex flex-col sm:flex-row gap-3"
              >
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-6 py-4 bg-white/10 border border-white/10 text-white placeholder-gray-400 focus:outline-none focus:border-emerald-400 transition-colors duration-300 rounded-lg backdrop-blur-sm"
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-8 py-4 bg-gradient-to-r from-emerald-500 to-amber-500 text-white font-bold hover:from-emerald-600 hover:to-amber-600 transition-colors duration-300 tracking-wider rounded-lg shadow-lg"
                  style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 700, letterSpacing: '0.1em' }}
                >
                  SUBSCRIBE
                </motion.button>
              </motion.div>
            </div>
          </div>

          {/* Footer */}
          <footer className="relative bg-white/5 backdrop-blur-md border-t border-white/10 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <p className="text-emerald-400 text-lg font-bold mb-2" style={{ fontFamily: "'Montserrat', sans-serif", fontWeight: 900 }}>URBAN WEAR</p>
              <p className="text-gray-500 text-sm" style={{ fontFamily: "'Poppins', sans-serif" }}>© 2024 URBAN WEAR. All rights reserved. Premium Men's Clothing Brand.</p>
            </div>
          </footer>
        </div>

        <style jsx>{`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes gridMove {
            0% { background-position: 0 0; }
            100% { background-position: 60px 60px; }
          }
          .animate-marquee {
            animation: marquee 20s linear infinite;
          }
        `}</style>
      </div>
    </>
  );
};

export default HomePage;