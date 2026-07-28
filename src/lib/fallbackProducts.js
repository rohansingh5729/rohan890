const fallbackProducts = [
  {
    _id: '6a61f58f7202324059b6864b',
    name: 'Premium Leather Jacket',
    description: 'Handcrafted genuine leather jacket with quilted lining and vintage brass zippers.',
    price: 8999,
    category: 'Jackets',
    brand: 'URBAN WEAR',
    images: [
      { url: '/premium leaather jacket.jpg', publicId: 'fallback-jacket-1' }
    ],
    stock: 12,
    frameType: 'Tailored',
    gender: 'Men',
    color: 'Black',
    material: 'Genuine Leather',
    rating: 4.8,
    numReviews: 18,
    reviews: []
  },
  {
    _id: '7b72c7e0d17b4c6b9d2c1134',
    name: 'Slim Fit Blazer',
    description: 'Modern tailored blazer in stretch wool blend with notch lapel and premium buttons.',
    price: 6499,
    category: 'Jackets',
    brand: 'URBAN WEAR',
    images: [
      { url: '/q.avif', publicId: 'fallback-blazer-1' }
    ],
    stock: 9,
    frameType: 'Slim Fit',
    gender: 'Men',
    color: 'Navy',
    material: 'Stretch Wool Blend',
    rating: 4.6,
    numReviews: 12,
    reviews: []
  },
  {
    _id: '8c13e4f2a48b3d7d6a9e2001',
    name: 'Street Style Hoodie',
    description: 'Oversized cotton hoodie with bold graphic print and kangaroo pocket.',
    price: 3299,
    category: 'Shirts',
    brand: 'URBAN WEAR',
    images: [
      { url: '/shopping.webp', publicId: 'fallback-hoodie-1' }
    ],
    stock: 15,
    frameType: 'Relaxed Fit',
    gender: 'Men',
    color: 'Grey',
    material: 'Cotton',
    rating: 4.4,
    numReviews: 10,
    reviews: []
  }
];

export const getFallbackProducts = () => fallbackProducts.map((product) => ({ ...product }));

export const getFallbackProductById = (id) => {
  return fallbackProducts.find((product) => product._id === id);
};
