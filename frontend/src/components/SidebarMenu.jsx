const categories = [
  "Woman’s Fashion",
  "Men’s Fashion",
  "Electronics",
  "Home & Lifestyle",
  "Medicine",
  "Sports & Outdoor",
  "Baby’s & Toys",
  "Groceries & Pets",
  "Health & Beauty",
];

const SidebarMenu = () => {
  return (
    <div className="hidden md:flex flex-col gap-4 text-gray-700 text-sm font-medium w-64 pr-6">
      {categories.map((cat, i) => (
        <button key={i} className="text-left hover:text-black">
          {cat}
        </button>
      ))}
    </div>
  );
};

export default SidebarMenu;
