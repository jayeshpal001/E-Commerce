import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/productApi';
import ProductCard from './ProductCard';

const BestSelling = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <section className="px-4 md:px-12 py-10 bg-white">
      {/* Top Bar */}
      <div className="flex justify-between items-start mb-6">
        {/* Left: Title */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-[6px] h-4 rounded bg-red-500"></div>
            <p className="text-sm text-red-500 font-semibold">This Month</p>
          </div>
          <h2 className="text-2xl font-bold">Best Selling Products</h2>
        </div>

        {/* Right: Button */}
        <button className="bg-red-500 text-white text-sm px-4 py-2 rounded hover:bg-red-600 transition self-start">
          View All
        </button>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {products.slice(0, 4).map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default BestSelling;
