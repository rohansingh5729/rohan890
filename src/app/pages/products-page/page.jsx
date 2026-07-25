'use client';
import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useAnimation } from 'framer-motion';
import { FiChevronLeft, FiChevronRight, FiStar, FiSearch, FiShoppingCart, FiHeart } from 'react-icons/fi';
import Navbar from '@/src/components/Navbar';

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
    totalProducts: 0,
    limit: 12,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activeImageIndex, setActiveImageIndex] = useState({});
  const [filters, setFilters] = useState({
    category: '',
    gender: '',
    frameType: '',
    search: '',
  });
  const controls = useAnimation();
  const searchInputRef = useRef(null);

  const fetchProducts = async (page = 1, filterParams = {}) => {
    try {
      setLoading(true);
      await controls.start({
        opacity: 0,
        transition: { duration: 0.3 },
      });

      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: pagination.limit.toString(),
        ...filterParams,
      }).toString();

      const response = await fetch(`/api/productcard?${queryParams}`);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();

      if (data.success) {
        setProducts(data.products);
        setPagination(data.pagination);
        setError(null);

        // Initialize active image index for each product
        const initialIndices = {};
        data.products.forEach((product) => {
          initialIndices[product._id] = 0;
        });
        setActiveImageIndex(initialIndices);

        await controls.start({
          opacity: 1,
          transition: { duration: 0.5 },
        });
      } else {
        setError(data.error || 'Failed to fetch products');
      }
    } catch (err) {
      console.error('Error fetching products:', err);
      setError(err.message || 'Failed to fetch products. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(1, filters);
  }, []);

  const handlePageChange = (newPage) => {
    if (newPage >= 1 && newPage <= pagination.totalPages && !loading) {
      fetchProducts(newPage, filters);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    fetchProducts(1, filters);
  };

  const handleClearFilters = () => {
    const clearedFilters = {
      category: '',
      gender: '',
      frameType: '',
      search: '',
    };
    setFilters(clearedFilters);
    fetchProducts(1, clearedFilters);
    if (searchInputRef.current) {
      searchInputRef.current.value = '';
    }
  };

  const handleNextImage = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => {
      const product = products.find((p) => p._id === productId);
      if (!product || !product.images || product.images.length === 0) return prev;
      const currentIndex = prev[productId] || 0;
      const nextIndex = (currentIndex + 1) % product.images.length;
      return { ...prev, [productId]: nextIndex };
    });
  };

  const handlePrevImage = (e, productId) => {
    e.preventDefault();
    e.stopPropagation();
    setActiveImageIndex((prev) => {
      const product = products.find((p) => p._id === productId);
      if (!product || !product.images || product.images.length === 0) return prev;
      const currentIndex = prev[productId] || 0;
      const prevIndex = (currentIndex - 1 + product.images.length) % product.images.length;
      return { ...prev, [productId]: prevIndex };
    });
  };

  const handleAddToCart = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Added to cart:', product);
    alert(`${product.name} added to cart`);
  };

  const handleAddToWishlist = (e, product) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Added to wishlist:', product);
    alert(`${product.name} added to wishlist`);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        when: 'beforeChildren',
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: 'spring',
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const loadingSkeleton = Array.from({ length: pagination.limit }, (_, index) => (
    <motion.div
      key={`skeleton-${index}`}
      variants={itemVariants}
      className="bg-white rounded-2xl overflow-hidden shadow-lg border border-gray-100"
    >
      <div className="relative h-64 bg-gradient-to-br from-cream-100 to-cream-200 animate-pulse"></div>
      <div className="p-5 space-y-3">
        <div className="h-5 bg-gray-200 rounded-full w-3/4 animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded-full w-1/2 animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded-full w-1/3 animate-pulse"></div>
        <div className="flex justify-between mt-4">
          <div className="h-6 bg-gray-200 rounded-full w-1/4 animate-pulse"></div>
          <div className="h-6 bg-gray-200 rounded-full w-1/3 animate-pulse"></div>
        </div>
      </div>
    </motion.div>
  ));

  return (
    <>
      <Navbar/>
      <div className="min-h-screen relative overflow-hidden pt-20" style={{ background: 'linear-gradient(135deg, #FFF8F0 0%, #FFF5E6 25%, #FEF9F0 50%, #FFF8EC 75%, #FDF6E8 100%)' }}>
        {/* Elegant Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Subtle cream orbs */}
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-amber-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-orange-50 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob" style={{ animationDelay: '2s' }}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-50 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob" style={{ animationDelay: '4s' }}></div>
          
          {/* Elegant pattern overlay */}
          <div className="absolute inset-0 opacity-5">
            <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
              <defs>
                <pattern id="elegant-grid" width="40" height="40" patternUnits="userSpaceOnUse">
                  <circle cx="20" cy="20" r="1" fill="currentColor" className="text-gray-400"/>
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#elegant-grid)" />
            </svg>
          </div>

          {/* Decorative lines */}
          <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent opacity-50"></div>
          <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-amber-200 to-transparent opacity-50"></div>
        </div>

        <div className="container mx-auto px-4 py-12 relative z-10">
          {/* Header Section */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, type: 'spring' }}
            className="text-center mb-12"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block mb-4"
            >
              <span className="text-amber-600 text-sm font-semibold tracking-widest uppercase bg-amber-50 px-4 py-2 rounded-full">
                Premium Collection
              </span>
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              <span className="bg-gradient-to-r from-amber-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
                Discover Our Collection
              </span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our premium selection of products designed to elevate your experience.
            </p>
          </motion.div>

          {/* Filter Section */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-10 bg-white/80 backdrop-blur-lg rounded-2xl shadow-xl p-6 border border-amber-100"
          >
            <form onSubmit={handleSearchSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  name="category"
                  value={filters.category}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-gray-800 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
                >
                  <option value="">All Categories</option>
                  <option value="Pants">Pants</option>
                  <option value="Jeans">Jeans</option>
                  <option value="Shirts">Shirts</option>
                  <option value="Watches">Watches</option>
                  <option value="Jackets">Jackets</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={filters.gender}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-gray-800 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
                >
                  <option value="">All Genders</option>
                  <option value="Men">Men</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Fit
                </label>
                <select
                  name="frameType"
                  value={filters.frameType}
                  onChange={handleFilterChange}
                  className="w-full px-3 py-2.5 rounded-lg bg-amber-50 border border-amber-200 text-gray-800 focus:ring-2 focus:ring-amber-500 focus:border-amber-500 transition-all"
                >
                  <option value="">All Fits</option>
                  <option value="Slim Fit">Slim Fit</option>
                  <option value="Regular Fit">Regular Fit</option>
                  <option value="Relaxed Fit">Relaxed Fit</option>
                  <option value="Tailored">Tailored</option>
                </select>
              </div>
              <div className="flex items-end gap-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full px-4 py-2.5 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg hover:from-amber-600 hover:to-orange-600 transition-all shadow-lg hover:shadow-amber-500/25 font-medium"
                >
                  Apply Filters
                </motion.button>
              </div>
            </form>
            {(filters.category || filters.gender || filters.frameType || filters.search) && (
              <motion.button
                onClick={handleClearFilters}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="mt-4 text-sm text-amber-600 hover:text-amber-700 underline font-medium"
              >
                Clear All Filters
              </motion.button>
            )}
          </motion.div>

          {error ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-red-50 border border-red-200 text-red-700 px-6 py-4 rounded-2xl max-w-md mx-auto text-center shadow-lg"
            >
              <p className="mb-3">{error}</p>
              <button
                onClick={() => fetchProducts(pagination.currentPage, filters)}
                className="mt-2 bg-red-600 hover:bg-red-700 text-white font-medium py-2 px-4 rounded-lg text-sm transition-all duration-300 shadow hover:shadow-md"
              >
                Retry
              </button>
            </motion.div>
          ) : (
            <>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                animate={loading ? 'hidden' : 'show'}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              >
                {loading ? (
                  loadingSkeleton
                ) : products.length === 0 ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="col-span-full text-center py-12"
                  >
                    <div className="text-6xl mb-4">🔍</div>
                    <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                    <button
                      onClick={handleClearFilters}
                      className="mt-4 text-amber-600 hover:text-amber-700 underline font-medium"
                    >
                      Clear filters and try again
                    </button>
                  </motion.div>
                ) : (
                  products.map((product, index) => (
                    <motion.div
                      key={product._id}
                      variants={itemVariants}
                      whileHover={{ y: -8, scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      transition={{ type: 'spring', stiffness: 300 }}
                      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 border border-amber-50 group"
                    >
                      <Link href={`products/${product._id}`} className="block">
                        <div className="relative h-64 overflow-hidden bg-gradient-to-br from-amber-50 to-orange-50">
                          {product.images && product.images.length > 0 ? (
                            <>
                              <Image
                                src={product.images[activeImageIndex[product._id] || 0]?.url || '/placeholder-product.jpg'}
                                alt={product.name || 'Product image'}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                                priority={index < 4}
                                onError={(e) => {
                                  e.target.src = '/placeholder-product.jpg';
                                }}
                              />
                              {/* Quick actions overlay */}
                              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={(e) => handleAddToCart(e, product)}
                                  className="bg-white text-gray-800 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 hover:bg-amber-50"
                                  aria-label="Buy Now"
                                >
                                  <FiShoppingCart className="w-5 h-5" />
                                </motion.button>
                                <motion.button
                                  whileHover={{ scale: 1.1 }}
                                  whileTap={{ scale: 0.9 }}
                                  onClick={(e) => handleAddToWishlist(e, product)}
                                  className="bg-white text-gray-800 p-3 rounded-full shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75 hover:bg-amber-50"
                                  aria-label="Add to wishlist"
                                >
                                  <FiHeart className="w-5 h-5" />
                                </motion.button>
                              </div>
                              {/* Image navigation dots */}
                              {product.images.length > 1 && (
                                <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
                                  {product.images.map((_, idx) => (
                                    <button
                                      key={idx}
                                      onClick={(e) => {
                                        e.preventDefault();
                                        e.stopPropagation();
                                        setActiveImageIndex((prev) => ({
                                          ...prev,
                                          [product._id]: idx,
                                        }));
                                      }}
                                      className={`w-2 h-2 rounded-full transition-all ${
                                        (activeImageIndex[product._id] || 0) === idx ? 'bg-amber-500 w-3' : 'bg-white/70'
                                      }`}
                                      aria-label={`View image ${idx + 1}`}
                                    />
                                  ))}
                                </div>
                              )}
                            </>
                          ) : (
                            <div className="w-full h-full bg-gradient-to-br from-amber-50 to-orange-50 flex items-center justify-center">
                              <span className="text-gray-400">No Image Available</span>
                            </div>
                          )}
                          {/* Navigation arrows */}
                          {product.images && product.images.length > 1 && (
                            <>
                              <button
                                onClick={(e) => handlePrevImage(e, product._id)}
                                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                aria-label="Previous image"
                              >
                                <FiChevronLeft className="w-4 h-4" />
                              </button>
                              <button
                                onClick={(e) => handleNextImage(e, product._id)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-2 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                                aria-label="Next image"
                              >
                                <FiChevronRight className="w-4 h-4" />
                              </button>
                            </>
                          )}
                        </div>
                        <div className="p-5">
                          <div className="flex justify-between items-start mb-2">
                            <h2 className="text-lg font-semibold text-gray-900 line-clamp-2 flex-1">
                              {product.name || 'Untitled Product'}
                            </h2>
                            <span className="text-lg font-bold text-amber-600 whitespace-nowrap ml-2">
                              ₹{(product.price || 0).toFixed(2)}
                            </span>
                          </div>
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {product.category && (
                              <span className="text-xs px-2.5 py-1 bg-amber-50 text-amber-700 rounded-full capitalize border border-amber-200">
                                {product.category}
                              </span>
                            )}
                            {product.brand && (
                              <span className="text-xs px-2.5 py-1 bg-orange-50 text-orange-700 rounded-full border border-orange-200">
                                {product.brand}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center">
                            <div className="flex items-center mr-2">
                              {[...Array(5)].map((_, i) => (
                                <FiStar
                                  key={i}
                                  className={`w-4 h-4 ${i < Math.round(product.rating || 0) ? 'text-amber-400 fill-amber-400' : 'text-gray-300'}`}
                                />
                              ))}
                            </div>
                            <span className="text-sm text-gray-500">
                              ({product.numReviews || 0} {product.numReviews === 1 ? 'review' : 'reviews'})
                            </span>
                          </div>
                        </div>
                      </Link>
                    </motion.div>
                  ))
                )}
              </motion.div>

              {/* Pagination */}
              {!loading && products.length > 0 && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="flex flex-col sm:flex-row justify-between items-center gap-4 mt-16 bg-white/80 backdrop-blur-lg rounded-2xl p-6 shadow-lg border border-amber-100"
                >
                  <div className="text-sm text-gray-600">
                    Showing {((pagination.currentPage - 1) * pagination.limit) + 1}-
                    {Math.min(pagination.currentPage * pagination.limit, pagination.totalProducts)} of{' '}
                    {pagination.totalProducts} products
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handlePageChange(pagination.currentPage - 1)}
                      disabled={pagination.currentPage === 1 || loading}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                        pagination.currentPage === 1 || loading
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-amber-50 hover:bg-amber-100 text-gray-700 hover:shadow-md border border-amber-200'
                      }`}
                    >
                      <FiChevronLeft className="w-4 h-4" />
                      <span className="hidden sm:inline">Previous</span>
                    </button>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(5, pagination.totalPages) }, (_, i) => {
                        let pageNum;
                        if (pagination.totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (pagination.currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (pagination.currentPage >= pagination.totalPages - 2) {
                          pageNum = pagination.totalPages - 4 + i;
                        } else {
                          pageNum = pagination.currentPage - 2 + i;
                        }

                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            disabled={loading}
                            className={`w-10 h-10 rounded-lg transition-all flex items-center justify-center ${
                              pagination.currentPage === pageNum
                                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/25'
                                : 'bg-amber-50 hover:bg-amber-100 text-gray-700 border border-amber-200'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}
                      {pagination.totalPages > 5 && pagination.currentPage < pagination.totalPages - 2 && (
                        <>
                          <span className="text-gray-400 px-2">...</span>
                          <button
                            onClick={() => handlePageChange(pagination.totalPages)}
                            disabled={loading}
                            className="w-10 h-10 rounded-lg bg-amber-50 hover:bg-amber-100 text-gray-700 border border-amber-200"
                          >
                            {pagination.totalPages}
                          </button>
                        </>
                      )}
                    </div>
                    <button
                      onClick={() => handlePageChange(pagination.currentPage + 1)}
                      disabled={pagination.currentPage === pagination.totalPages || loading}
                      className={`flex items-center gap-1 px-4 py-2 rounded-lg transition-all ${
                        pagination.currentPage === pagination.totalPages || loading
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-amber-50 hover:bg-amber-100 text-gray-700 hover:shadow-md border border-amber-200'
                      }`}
                    >
                      <span className="hidden sm:inline">Next</span>
                      <FiChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </div>

      <style jsx global>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
      `}</style>
    </>
  );
}