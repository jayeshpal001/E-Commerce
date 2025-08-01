const FeaturedBlock = () => {
  return (
    <section className="px-4 md:px-12 py-10 bg-white">
      {/* Top Heading */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <div className="w-[6px] h-4 rounded bg-red-500"></div>
          <p className="text-sm text-red-500 font-semibold">Featured</p>
        </div>
        <h2 className="text-2xl font-bold">New Arrival</h2>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* PS5 Block */}
        <div className="relative h-96 rounded-xl overflow-hidden bg-black text-white p-6 flex flex-col justify-between">
          <div className="z-10 relative">
            <h3 className="text-xl font-semibold">PlayStation 5</h3>
            <p className="text-sm mt-2 max-w-sm">
              Black and White version of the PS5 coming out on sale.
            </p>
            <button className="mt-4 bg-white text-black px-4 py-2 rounded hover:bg-red-500 hover:text-white transition">
              Shop Now
            </button>
          </div>
          <div className="absolute bottom-0 right-0 w-[55%] md:w-[48%] h-full flex items-end justify-end pr-4">
            <img
              src="/images/playstation.png"
              alt="PS5"
              className="w-full object-contain opacity-80"
            />
          </div>
        </div>

        {/* Right Side - 3 Small Promo Cards */}
        <div className="grid sm:grid-cols-2 grid-cols-1 gap-4">
          {/* Women’s Collection */}
          <div className="relative h-48 rounded-xl overflow-hidden bg-black text-white p-6">
            <div className="z-10 relative">
              <h3 className="text-lg font-semibold">Women’s Collections</h3>
              <p className="text-sm mt-1">Featured woman collections that give you another vibe.</p>
              <button className="mt-2 text-sm underline">Shop Now</button>
            </div>
            <div className="absolute bottom-0 right-0 w-[40%] h-full flex items-end justify-end pr-4">
              <img
                src="/images/women.jpg"
                alt="Women"
                className="w-full object-contain opacity-80"
              />
            </div>
          </div>

          {/* Speakers */}
          <div className="relative h-48 rounded-xl overflow-hidden bg-black text-white p-6">
            <div className="z-10 relative">
              <h3 className="text-lg font-semibold">Speakers</h3>
              <p className="text-sm mt-1">Amazon wireless speakers</p>
              <button className="mt-2 text-sm underline">Shop Now</button>
            </div>
            <div className="absolute bottom-0 right-0 w-[40%] h-full flex items-end justify-end pr-4">
              <img
                src="/images/speaker.png"
                alt="Speaker"
                className="w-full object-contain opacity-80"
              />
            </div>
          </div>

          {/* Perfume */}
          <div className="relative h-48 sm:col-span-2 rounded-xl overflow-hidden bg-black text-white p-6">
            <div className="z-10 relative">
              <h3 className="text-lg font-semibold">Perfume</h3>
              <p className="text-sm mt-1">GUCCI INTENSE OUD EDP</p>
              <button className="mt-2 text-sm underline">Shop Now</button>
            </div>
            <div className="absolute bottom-0 right-0 w-[30%] h-full flex items-end justify-end pr-4">
              <img
                src="/images/perfume.png"
                alt="Perfume"
                className="w-full object-contain opacity-80"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedBlock;
