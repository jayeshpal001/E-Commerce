const products = [
  {
    name: 'The north coat',
    image: '/images/hoodie.png', // Save the coat image with this name
    description: 'Stylish winter coat with premium insulation.',
    brand: 'NorthWear',
    category: 'Clothing',
    price: 260,
    originalPrice: 360,
    countInStock: 8,
    rating: 4.5,
    numReviews: 65,
  },
  {
    name: 'Gucci duffle bag',
    image: '/images/bag.png', // Save this Gucci bag image
    description: 'Luxury duffle bag with authentic design and fine leather.',
    brand: 'Gucci',
    category: 'Accessories',
    price: 960,
    originalPrice: 1160,
    countInStock: 5,
    rating: 4.8,
    numReviews: 65,
  },
  {
    name: 'RGB liquid CPU Cooler',
    image: '/images/cooler.png', // Save this RGB Cooler image
    description: 'Efficient CPU liquid cooling system with RGB lighting.',
    brand: 'CoolerMaster',
    category: 'Electronics',
    price: 160,
    originalPrice: 170,
    countInStock: 12,
    rating: 4.7,
    numReviews: 65,
  },
  {
    name: 'Small BookSelf',
    image: '/images/bookset.png', // Save this wooden shelf image
    description: 'Compact bookshelf ideal for minimal modern decor.',
    brand: 'WoodArt',
    category: 'Furniture',
    price: 360,
    originalPrice: 360, // No discount shown
    countInStock: 6,
    rating: 4.6,
    numReviews: 65,
  },
];

module.exports = products;
