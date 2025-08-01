const MusicPromo = () => {
  return (
    <section className="bg-gradient-to-br from-gray-900 to-black px-4 md:px-12 py-10 text-white rounded-xl my-12 flex flex-col md:flex-row justify-between items-center gap-10">
      
      {/* Left Side Content */}
      <div className="flex-1 space-y-4">
        <p className="text-green-500 font-semibold">Categories</p>
        <h2 className="text-3xl md:text-4xl font-bold leading-tight">
          Enhance Your <br /> Music Experience
        </h2>

        {/* Countdown Timer */}
        <div className="flex gap-4 mt-4">
          {[
            { value: '23', label: 'Hours' },
            { value: '05', label: 'Days' },
            { value: '59', label: 'Minutes' },
            { value: '35', label: 'Seconds' }
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white text-black w-16 h-16 flex flex-col justify-center items-center rounded-full shadow-md"
            >
              <p className="text-lg font-bold">{item.value}</p>
              <p className="text-xs">{item.label}</p>
            </div>
          ))}
        </div>

        {/* Buy Now Button */}
        <button className="mt-6 bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded font-semibold transition">
          Buy Now!
        </button>
      </div>

      {/* Right Side Image */}
      <div className="flex-1 flex justify-center">
        <img
          src="/images/jbl.png"
          alt="JBL Speaker"
          className="w-full max-w-lg object-contain"
        />
      </div>
    </section>
  );
};

export default MusicPromo;
