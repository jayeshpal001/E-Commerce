import { FiHeart, FiShoppingCart, FiUser } from "react-icons/fi";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="border-b shadow-sm">
      {/* Top section - Language + Links */}
      <div className="flex justify-between items-center text-sm px-4 md:px-12 py-2 bg-gray-100">
        <div>
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!{" "}
          <span className="underline ml-2 cursor-pointer">Shop Now</span>
        </div>
        <div className="flex items-center space-x-2">
          <span>English</span>
          <select className="bg-transparent outline-none">
            <option>English</option>
            <option>Hindi</option>
          </select>
        </div>
      </div>

      {/* Main navbar */}
      <nav className="flex justify-between items-center px-4 md:px-12 py-4">
        {/* Logo */}
        <h1 className="text-2xl font-bold">Exclusive</h1>

        {/* Menu Links */}
        <ul className="hidden md:flex gap-6 font-medium text-gray-700">
          <NavLink to="/"> <li className="cursor-pointer hover:text-black">Home</li></NavLink>
          <NavLink to="/contact"> <li className="cursor-pointer hover:text-black">Contact</li></NavLink>
          <NavLink to="/about"> <li className="cursor-pointer hover:text-black">About</li></NavLink>
          <NavLink to="/signUp"> <li className="cursor-pointer hover:text-black">Sign Up</li></NavLink>
          <NavLink to="/login"> <li className="cursor-pointer hover:text-black">Login</li></NavLink>  
        </ul>

        {/* Search + Icons */}
        <div className="flex items-center gap-4">
          <input
            type="text"
            placeholder="What are you looking for?"
            className="px-4 py-1 border rounded-lg text-sm hidden md:block"
          />
          <FiHeart size={20} className="cursor-pointer" />
          <FiShoppingCart size={20} className="cursor-pointer" />
          <FiUser size={20} className="cursor-pointer" />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
