import { useEffect, useState } from "react";
import { fetchProducts } from "../api/productApi";
import { FiHeart, FiEye } from "react-icons/fi";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

const FlashSale = () => {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  return (
    <section className="px-4 md:px-12 py-10 bg-white">
      {/* Heading Row */}
      <div className="flex justify-between items-center mb-6">
        {/* Left Side: Today’s + Title + Timer */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          {/* Left Side: Today’s label + Heading + Timer */}
          <div>
            {/* Red label */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-[6px] h-4 rounded bg-red-500"></div>
              <p className="text-red-500 text-sm font-semibold">Today’s</p>
            </div>
            <div className="flex space-x-20">
              {/* Heading */}
              <h2 className="text-2xl font-bold ">Flash Sales</h2>

              {/* Timer (new line) */}
              <div className="flex gap-3 text-xs md:text-sm font-semibold text-black">
                {["03", "23", "19", "56"].map((val, i) => (
                  <div key={i} className="text-center">
                    <p className="text-2xl font-bold">{val}</p>
                    <p className="text-[10px] text-gray-500">
                      {["Days", "Hours", "Minutes", "Seconds"][i]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Arrows */}
          <div className="flex gap-2 mt-4 md:mt-0">
            <div className="swiper-button-prev bg-gray-100 p-2 rounded-full hover:bg-red-500 hover:text-white transition cursor-pointer">
              ←
            </div>
            <div className="swiper-button-next bg-gray-100 p-2 rounded-full hover:bg-red-500 hover:text-white transition cursor-pointer">
              →
            </div>
          </div>
        </div>

        {/* Right Side: Navigation Arrows */}
        <div className="flex gap-2">
          <div className="swiper-button-prev bg-gray-100 p-2 rounded-full hover:bg-red-500 hover:text-white transition cursor-pointer">
            ←
          </div>
          <div className="swiper-button-next bg-gray-100 p-2 rounded-full hover:bg-red-500 hover:text-white transition cursor-pointer">
            →
          </div>
        </div>
      </div>

      {/* Product Slider */}
      <Swiper
        modules={[Navigation]}
        navigation={{
          nextEl: ".swiper-button-next",
          prevEl: ".swiper-button-prev",
        }}
        spaceBetween={20}
        slidesPerView={2}
        breakpoints={{
          768: { slidesPerView: 4 },
        }}
      >
        {products.slice(0, 6).map((product, i) => {
          const discount = Math.floor(Math.random() * 30) + 10;
          const oldPrice = product.price + 100;

          return (
            <SwiperSlide key={product._id}>
              <div className="group relative bg-white border rounded-lg p-4 hover:shadow-md transition-all">
                {/* Discount badge */}
                <div className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
                  -{discount}%
                </div>

                {/* Icons */}
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  <button className="bg-gray-100 p-1 rounded-full hover:bg-red-100">
                    <FiHeart size={16} />
                  </button>
                  <button className="bg-gray-100 p-1 rounded-full hover:bg-blue-100">
                    <FiEye size={16} />
                  </button>
                </div>

                {/* Product image */}
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-36 object-contain mb-2"
                />

                {/* Name */}
                <h3 className="text-sm font-medium">{product.name}</h3>

                {/* Price */}
                <div className="flex gap-2 mt-1 text-sm font-semibold">
                  <span className="text-red-600">${product.price}</span>
                  <span className="line-through text-gray-400 text-xs">
                    ${oldPrice}
                  </span>
                </div>

                {/* Ratings */}
                <div className="text-yellow-400 text-xs mt-1">
                  {"★".repeat(4)}
                  {"☆"} <span className="text-gray-500 ml-1">(88)</span>
                </div>

                {/* Add to Cart: Only on hover */}
                <button className="absolute bottom-4 left-4 right-4 bg-black text-white py-2 rounded opacity-0 group-hover:opacity-100 transition text-sm">
                  Add To Cart
                </button>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      {/* View All Products */}
      <div className="flex justify-center mt-10">
        <button className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600 transition">
          View All Products
        </button>
      </div>
    </section>
  );
};

export default FlashSale;
