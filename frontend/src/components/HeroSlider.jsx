import { Carousel } from 'react-responsive-carousel';
import heroIphone from '../assets/hero_endframe__cvklg0xk3w6e_large 2.png'
const HeroSlider = () => {
  return (
    <Carousel
      showThumbs={false}
      showStatus={false}
      autoPlay
      infiniteLoop
      interval={4000}
      stopOnHover
      showArrows={false}
      renderIndicator={(onClickHandler, isSelected, index, label) => {
        const className = isSelected
          ? 'w-2 h-2 bg-red-500 rounded-full inline-block mx-1'
          : 'w-2 h-2 bg-gray-400 rounded-full inline-block mx-1';
        return (
          <span
            key={index}
            className={className}
            onClick={onClickHandler}
            aria-label={`Slide ${label}`}
          ></span>
        );
      }}
    >
      {/* Slide */}
      <div className="bg-black text-white flex flex-col justify-center md:flex-row items-center p-6 md:p-10 h-[300px] md:h-[370px] rounded-xl relative overflow-hidden">
        <div className="md:w-1/2 z-10 text-left">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg"
            alt="Apple Logo"
            className="w-6 h-6 mb-2"
          />
          <p className="text-sm mb-1">iPhone 14 Series</p>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
            Up to 10% <br /> off Voucher
          </h2>
          <button className="mt-2 inline-flex items-center gap-2 text-white text-sm border-b border-white hover:text-red-500 transition">
            Shop Now <span className="text-lg">→</span>
          </button>
        </div>

        <div className="md:w-1/2 flex justify-end mt-6 md:mt-0">
          <img
            src={heroIphone}
            alt="iPhone Hero"
            className="w-52 md:w-72 object-contain"
          />
        </div>
      </div>
    </Carousel>
  );
};

export default HeroSlider;
