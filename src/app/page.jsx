"use client"
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';
import { motion } from 'framer-motion';


const HomePage = () => {
  const router = useRouter();

  // Featured stylish eyewear essentials
  const products = [
    {
      _id: '1',
      name: 'Aviator Gold Sunglasses',
      brand: 'URBAN SHADES',
      price: 3499.00,
      images: ['/number1.png'],
      description: 'Classic aviator silhouette with gold-tone metal frames and gradient smoke lenses.'
    },
    {
      _id: '2',
      name: 'Retro Cat-Eye Frames',
      brand: 'URBAN SHADES',
      price: 2899.00,
      images: ['/number2.png'],
      description: 'Bold cat-eye shape in glossy black acetate with UV400 protection and spring hinges.'
    },
    {
      _id: '3',
      name: 'Oversized Square Sunnies',
      brand: 'URBAN SHADES',
      price: 4599.00,
      images: ['/number3.png'],
      description: 'Statement-making oversized square frames with polarized lenses and tortoise finish.'
    },
    {
      _id: '4',
      name: 'Round Vintage Glasses',
      brand: 'URBAN SHADES',
      price: 5299.00,
      images: ['/number4.png'],
      description: 'Timeless round metal frames with blue-light filtering and anti-reflective coating.'
    },
    {
      _id: '5',
      name: 'Sport Shield Wraparound',
      brand: 'URBAN SHADES',
      price: 1799.00,
      images: ['/number1.png'],
      description: 'Futuristic wraparound shield design with mirrored lenses and adjustable nose pads.'
    },
    {
      _id: '6',
      name: 'Geometric Hexagon Glasses',
      brand: 'URBAN SHADES',
      price: 2199.00,
      images: ['/number2.png'],
      description: 'Unique hexagon-shaped frames in thin metal with rose gold tinted prescription-ready lenses.'
    }
  ];

  return (
    <div className="min-h-screen bg-black pt-24">
      {/* Hero Section - Sunglass aesthetic with URBAN SHADES */}
      <div className="relative bg-gray-950 w-full overflow-hidden">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-amber-900/40 via-gray-950 to-rose-900/30" />
        
        {/* Animated lines pattern */}
        <div className="absolute inset-0 opacity-10">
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
                <span className="text-amber-400 text-sm font-bold tracking-widest uppercase">URBAN SHADES • New Drop SS24</span>
              </motion.div>
              
              <motion.h1 
                initial={{ opacity: 0, y: -30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl tracking-tighter font-black text-white sm:text-5xl md:text-6xl lg:text-7xl"
              >
                <span className="block bg-gradient-to-r from-amber-400 via-rose-400 to-purple-400 bg-clip-text text-transparent">
                  URBAN SHADES
                </span>
                <span className="block text-white mt-3 text-2xl sm:text-3xl md:text-4xl">STYLISH EYEWEAR</span>
              </motion.h1>
              
              <motion.p 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="mt-6 max-w-lg mx-auto text-lg text-gray-400 sm:text-xl md:mt-8 md:max-w-2xl"
              >
                Statement eyewear that defines your look. Bold frames, premium lenses, and unmistakable style for every face.
              </motion.p>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-10 flex flex-col sm:flex-row justify-center gap-4"
              >
                <button 
                  onClick={() => router.push('/pages/products-page')}
                  className="group relative px-8 py-4 bg-amber-600 text-white font-bold text-lg rounded-none overflow-hidden transition-all duration-300 hover:bg-amber-500"
                >
                  <span className="relative z-10">SHOP THE DROP</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600 to-rose-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </button>
                <button 
                  onClick={() => router.push('/pages/products-page')}
                  className="px-8 py-4 border-2 border-white/30 text-white font-bold text-lg rounded-none hover:border-amber-400 hover:text-amber-400 transition-all duration-300"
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
            alt="URBAN SHADES stylish eyewear collection"
            fill
            className="object-cover"
            priority
            quality={100}
          />
        </div>
      </div>

      {/* Brand Marquee */}
      <div className="bg-gray-950 border-y border-gray-800 py-4 overflow-hidden">
        <div className="flex animate-marquee whitespace-nowrap">
          {['URBAN SHADES', 'STYLISH EYEWEAR', 'PREMIUM LENSES', 'BOLD FRAMES', 'EYE CANDY', 'SHADE CULTURE'].map((brand, i) => (
            <span key={i} className="mx-8 text-2xl font-black text-gray-700 hover:text-amber-400 transition-colors duration-300 cursor-pointer">
              {brand}
            </span>
          ))}
        </div>
      </div>

      {/* Featured Products - Eyewear grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <div className="text-center mb-16">
            <span className="text-amber-400 text-sm font-semibold tracking-[0.3em] uppercase">URBAN SHADES</span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
              LATEST EYEWEAR
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-gray-400 mx-auto">
              Curated eyewear that completes your look. Bold designs, premium optics.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <motion.div
                key={product._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                whileHover={{ y: -5 }}
                className="group relative bg-gray-900 rounded-none overflow-hidden border border-gray-800 hover:border-amber-500/50 transition-all duration-500 cursor-pointer"
                onClick={() => router.push(`/product?id=${product._id}`)}
              >
                <div className="aspect-[3/4] w-full relative bg-gray-950 overflow-hidden">
                  <Image
                    src={product.images[0]}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  
                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                    <p className="text-white text-sm font-medium translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                      {product.description}
                    </p>
                  </div>

                  {/* Badge */}
                  <div className="absolute top-4 left-4 bg-amber-600 px-3 py-1">
                    <span className="text-white text-xs font-bold tracking-wider">NEW</span>
                  </div>
                </div>
                
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-white mb-1 group-hover:text-amber-400 transition-colors duration-300">
                        {product.name}
                      </h3>
                      <p className="text-sm text-gray-500 font-medium tracking-wider">{product.brand}</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center mt-4">
                    <p className="text-xl font-black text-white">₹{product.price.toLocaleString()}</p>
                    <button className="w-10 h-10 bg-amber-600 flex items-center justify-center hover:bg-amber-500 transition-colors duration-300">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-white" viewBox="0 0 20 20" fill="currentColor">
                        <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0zM6.5 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                      </svg>
                    </button>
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
              className="group relative inline-flex items-center px-10 py-5 bg-transparent border-2 border-amber-500 text-amber-400 font-bold text-lg tracking-wider hover:text-white transition-colors duration-300 overflow-hidden"
            >
              <span className="relative z-10">VIEW ALL EYEWEAR</span>
              <div className="absolute inset-0 bg-amber-600 translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
              <svg xmlns="http://www.w3.org/2000/svg" className="relative z-10 ml-4 h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Features Section - Eyewear */}
      <div className="bg-gray-950 py-20 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="text-amber-400 text-sm font-semibold tracking-[0.3em] uppercase">URBAN SHADES</span>
            <h2 className="mt-4 text-4xl font-black tracking-tight text-white sm:text-5xl">
              WHY OUR EYEWEAR STANDS OUT
            </h2>
            <p className="mt-6 max-w-2xl text-lg text-gray-400 mx-auto">
              We don't just make glasses. We craft statements. Premium eyewear for those who see differently.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                name: 'Premium Optics',
                description: 'Crystal-clear polarized lenses with 100% UV400 protection. See the world in perfect clarity.',
                icon: 'M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z'
              },
              {
                name: 'Bold Designs',
                description: 'Statement-making frames that turn heads. From classic to avant-garde, find your signature look.',
                icon: 'M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01'
              },
              {
                name: 'Perfect Fit Guarantee',
                description: 'Every pair includes adjustable nose pads and spring hinges. If it doesn\'t fit perfectly, we\'ll make it right.',
                icon: 'M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z'
              },
            ].map((feature, index) => (
              <motion.div
                key={feature.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 * index }}
                className="group relative bg-gray-900 p-8 border border-gray-800 hover:border-amber-500/50 transition-all duration-500"
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-600 to-rose-600 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500" />
                
                <div className="flex items-center justify-center w-14 h-14 bg-amber-600/10 mb-6">
                  <svg className="h-7 w-7 text-amber-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={feature.icon} />
                  </svg>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3">{feature.name}</h3>
                <p className="text-gray-400 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-black py-20 border-t border-gray-800">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black text-white sm:text-4xl">JOIN THE URBAN SHADES COMMUNITY</h2>
          <p className="mt-4 text-gray-400">Get early access to new eyewear drops, exclusive content, and 10% off your first order.</p>
          
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-gray-900 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-amber-500 transition-colors duration-300"
            />
            <button className="px-8 py-4 bg-amber-600 text-white font-bold hover:bg-amber-500 transition-colors duration-300 tracking-wider">
              SUBSCRIBE
            </button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gray-950 border-t border-gray-800 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-400 text-lg font-bold mb-2">URBAN SHADES</p>
          <p className="text-gray-500 text-sm">© 2024 URBAN SHADES. All rights reserved. Premium Eyewear Brand.</p>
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
  );
};

export default HomePage;