import { useEffect, useState } from 'react';
import { fetchProducts } from '../api/productApi';
import ProductCard from './ProductCard';

const OurProducts = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <section className="px-4 md:px-12 py-10 bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <div>
          <p className="text-sm text-red-500 font-semibold">Our Products</p>
          <h2 className="text-2xl font-bold">Explore Our Products</h2>
        </div>
        <button className="text-sm border px-4 py-2 rounded hover:bg-black hover:text-white transition">
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
        {products.map((product, i) => (
          <ProductCard
            key={product._id}
            product={product}
            isNew={i % 3 === 0} // Add "NEW" tag to every 3rd item for now
          />
        ))}
      </div>
    </section>
  );
};

export default OurProducts;
