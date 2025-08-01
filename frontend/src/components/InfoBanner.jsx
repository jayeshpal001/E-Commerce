import { FiTruck, FiHeadphones, FiRefreshCw } from 'react-icons/fi';

const InfoBanner = () => {
  const infos = [
    {
      icon: <FiTruck size={20} />,
      title: "FREE AND FAST DELIVERY",
      desc: "Free delivery for all orders over $140",
    },
    {
      icon: <FiHeadphones size={20} />,
      title: "24/7 CUSTOMER SERVICE",
      desc: "Friendly 24/7 customer support",
    },
    {
      icon: <FiRefreshCw size={20} />,
      title: "MONEY BACK GUARANTEE",
      desc: "We return money within 30 days",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 text-center">
        {infos.map((info, i) => (
          <div key={i} className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-black border-4 border-gray-300 flex items-center justify-center text-white">
              {info.icon}
            </div>
            <h4 className="font-bold text-sm uppercase">{info.title}</h4>
            <p className="text-xs text-gray-600">{info.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default InfoBanner;
