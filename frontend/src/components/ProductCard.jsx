const ProductCard = ({ product, isNew }) => {
  const discount = Math.floor(Math.random() * 30) + 10;

  return (
    <div className="relative bg-white p-4 rounded-xl shadow hover:shadow-md group transition">
      {/* Discount */}
      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 text-xs rounded">
        -{discount}%
      </div>

      {/* NEW Badge */}
      {isNew && (
        <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 text-xs rounded">
          NEW
        </div>
      )}

      <img
        src={product.image}
        alt={product.name}
        className="w-full h-40 object-contain mb-4"
      />
      <h3 className="font-semibold">{product.name}</h3>
      <p className="text-red-600 font-bold mt-1">${product.price}</p>

      <button className="mt-4 bg-black text-white w-full py-2 rounded hover:bg-red-600 transition">
        Add To Cart
      </button>
    </div>
  );
};

export default ProductCard;
