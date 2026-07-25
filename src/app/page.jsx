"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';
import Navbar from '@/src/components/Navbar';

const HomePage = () => {
  const router = useRouter();

  // Featured stylish men's clothing
  const products = [
    {
      _id: '1',
      name: 'Premium Leather Jacket',
      brand: 'URBAN WEAR',
      price: 8999.00,
      images: ['/number1.png'],
      description: 'Handcrafted genuine leather jacket with quilted lining and vintage brass zippers.'
    },
    {
      _id: '2',
      name: 'Slim Fit Blazer',
      brand: 'URBAN WEAR',
      price: 6499.00,
      images: ['/number2.png'],
      description: 'Modern tailored blazer in stretch wool blend with notch lapel and premium buttons.'
    },
    {
      _id: '3',
      name: 'Street Style Hoodie',
      brand: 'URBAN WEAR',
      price: 3299.00,
      images: ['/number3.png'],
      description: 'Oversized cotton hoodie with bold graphic print and kangaroo pocket.'
    },
    {
      _id: '4',
      name: 'Designer Denim Jeans',
      brand: 'URBAN WEAR',
      price: 4299.00,
      images: ['/number4.png'],
      description: 'Slim-fit distressed denim with custom wash and signature leather patch.'
    },
    {
      _id: '5',
      name: 'Classic Oxford Shirt',
      brand: 'URBAN WEAR',
      price: 2499.00,
      images: ['/number1.png'],
      description: 'Premium cotton oxford button-down with pearl buttons and crisp collar.'
    },
    {
      _id: '6',
      name: 'Urban Cargo Pants',
      brand: 'URBAN WEAR',
      price: 3799.00,
      images: ['/number2.png'],
      description: 'Tactical-style cargo pants with multiple pockets and adjustable waist tabs.'
    }
  ];

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section - Fashion aesthetic with URBAN WEAR */}
      <div className="relative w-full overflow-hidden" style={{ background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)' }}>
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-gray-900 to-orange-900/20" />
        
        {/* Animated lines pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.1)_50%,transparent_75%)] bg-[length:20px_20px] animate-pulse" />
        </div>

        {/* Text content */}
        <div className="relative z-10 w-full py-20 sm:py-28 lg:py-36">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-block mb-6 px-6 py-2 bg-amber-600/20 border border-amber-500/50 rounded-full"
              >
                <span className="text-amber-400 text-sm font-bold tracking-widest uppercase">URBAN WEAR • New Collection 2024</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl tracking-tighter font-black text-white sm:text-5xl md:text-6xl lg:text-7xl"
              >
                <span className="block bg-gradient-to-r from-amber-400 via-orange-400 to-red-400 bg-clip-text text-transparent">
                  URBAN WEAR
                </span>
                <span className="block text-white mt-3 text-2xl sm:text-3xl md:text-4xl">STYLISH MEN'S CLOTHING</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 max-w-lg mx-auto text-lg text-gray-300 sm:text-xl md:mt-8 md:max-w-2xl"
              >
                Premium menswear that defines your style. From classic tailoring to street fashion, discover pieces that make a statement.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
              >
                <button 
                  onClick={() => router.push('/pages/products-page')}
                  className="group relative px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold text-lg rounded-lg overflow-hidden transition-all duration-300 hover:from-amber-600 hover:to-orange-600 shadow-lg hover:shadow-amber-500/25"
                >
                  <span className="relative z-10">SHOP NEW ARRIVALS</span>
                </button>
                <button 
                  onClick={() => router.push('/pages/products-page')}
                  className="px-8 py-4 border-2 border-white/30 text-white font-bold text-lg rounded-lg hover:border-amber-400 hover:text-amber-400 transition-all duration-300 backdrop-blur-sm"
                >
                  EXPLORE COLLECTION
                </button>
              </motion.div>
            </div>
          </div>
        </div>
        
        {/* Hero image overlay */}
        <div className="absolute inset-0 w-full h-full mix-blend-overlay opacity-40">
          <Image
            src="/HeroPicture.png"
            alt="URBAN WEAR stylish men's clothing collection"
            fill
            className="object-cover"
            priority
            quality={100}
          />
        </div>
      </div>

      {/* Brand Marquee */}
      <div className="bg-white border-y border-gray-200 py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {['URBAN WEAR', 'PREMIUM MENSWEAR', 'STREET STYLE', 'MODERN TAILORING', 'LUXURY BASICS', 'CONTEMPORARY FASHION'].map((brand, i) => (
            <span key={i} className="mx-8 text-2xl font-black text-gray-300 hover:text-amber-500 transition-colors duration-300 cursor-pointer">
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Products - Men's Clothing Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-gradient-to-b from-gray-50 to-white">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-center mb-16">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="inline-block mb-4"
            >
              <span className="text-amber-600 text-sm font-semibold tracking-[0.3em] uppercase bg-amber-50 px-4 py-2 rounded-full">
                URBAN WEAR
              </span>
            </motion.div>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              LATEST COLLECTION
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-gray-600 mx-auto">
              Curated menswear that completes your wardrobe. Bold designs, premium fabrics, impeccable fits.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -8 }}
                className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-100"
                onClick={() => router.push(`/pages/products-page`)}
              >
                <div className="aspect-[3/4] w-full relative bg-gradient-to-br from-gray-100 to-amber-50 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <p className="text-white text-sm font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {product.description}
                    </p>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-amber-500 to-orange-500 px-3 py-1 rounded-full">
                    <span className="text-white text-xs font-bold tracking-wider">NEW</span>
                  </div>
                  
                  {/* Quick Actions */}
                  <div className="absolute top-4 right-4 space-y-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg hover:bg-amber-50 transition-colors">
                      <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                      </svg>
                    </button>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-600 transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium tracking-wider">{product.brand}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-black text-gray-900">₹{product.price.toLocaleString()}</p>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="w-10 h-10 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center hover:from-amber-600 hover:to-orange-600 transition-colors duration-300 shadow-lg"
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
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push('/pages/products-page')}
              className="group relative inline-flex items-center px-10 py-5 bg-white border-2 border-amber-500 text-amber-600 font-bold text-lg tracking-wider hover:text-white transition-colors duration-300 overflow-hidden rounded-lg shadow-lg"
            >
              <span className="relative z-10">VIEW ALL PRODUCTS</span>
              <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <svg xmlns="http://www.w3.org/2000/svg" className="relative z-10 ml-4 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Features Section - Men's Clothing Benefits */}
      <div className="bg-gradient-to-b from-gray-50 to-amber-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-600 text-sm font-semibold tracking-[0.3em] uppercase bg-white px-4 py-2 rounded-full border border-amber-200">URBAN WEAR</span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
              WHY CHOOSE URBAN WEAR
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-gray-600 mx-auto">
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
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 * index }}
                className="group relative bg-white p-8 rounded-2xl border border-gray-100 hover:border-amber-200 transition-all duration-500 shadow-lg hover:shadow-xl"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 to-orange-500 rounded-t-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <div className="flex items-center justify-center w-14 h-14 bg-amber-50 mb-6 rounded-xl group-hover:bg-amber-100 transition-colors">
                  <svg className="h-7 w-7 text-amber-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.name}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-white py-20 border-t border-gray-100">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-gray-900 sm:text-4xl">JOIN THE URBAN WEAR COMMUNITY</h2>
          <p className="mt-4 text-gray-600">Get early access to new collections, exclusive offers, and 10% off your first order.</p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-gray-50 border border-gray-200 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-amber-500 transition-colors duration-300 rounded-lg"
            />
            <button className="px-8 py-4 bg-gradient-to-r from-amber-500 to-orange-500 text-white font-bold hover:from-amber-600 hover:to-orange-600 transition-colors duration-300 tracking-wider rounded-lg shadow-lg hover:shadow-amber-200/50">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-amber-400 text-lg font-bold mb-2">URBAN WEAR</p>
          <p className="text-gray-400 text-sm">© 2024 URBAN WEAR. All rights reserved. Premium Men's Clothing Brand.</p>
        </div>
      </footer>

      <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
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