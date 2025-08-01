const categories = [
  { title: "Phones", icon: "📱" },
  { title: "Computers", icon: "💻" },
  { title: "SmartWatch", icon: "⌚" },
  { title: "Camera", icon: "📷" },
  { title: "HeadPhones", icon: "🎧" },
  { title: "Gaming", icon: "🎮" },
];

const CategoryGrid = () => {
  return (
    <section className="px-4 md:px-12 py-10 bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Browse By Category</h2>
        <button className="text-sm border px-4 py-2 rounded hover:bg-black hover:text-white transition">
          View All
        </button>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
        {categories.map((item, i) => (
          <div
            key={i}
            className="flex flex-col items-center justify-center bg-white p-4 rounded-lg shadow hover:bg-red-100 transition cursor-pointer"
          >
            <div className="text-3xl">{item.icon}</div>
            <div className="mt-2 text-sm font-medium text-gray-700">
              {item.title}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
