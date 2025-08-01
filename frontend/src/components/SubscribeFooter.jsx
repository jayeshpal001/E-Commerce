const SubscribeFooter = () => {
  return (
    <footer className="bg-black text-white pt-10 px-4 md:px-12">
      <div className="grid sm:grid-cols-2 md:grid-cols-5 gap-6 pb-10 border-b border-gray-700">

        {/* Subscribe */}
        <div className="col-span-2">
          <h3 className="text-xl font-bold mb-2">Exclusive</h3>
          <p className="text-sm">Subscribe</p>
          <p className="text-xs mb-4">Get 10% off your first order</p>
          <div className="flex">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-2 rounded-l bg-white text-black text-sm w-full"
            />
            <button className="bg-red-500 px-4 rounded-r hover:bg-red-600 transition text-sm">
              Subscribe
            </button>
          </div>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-bold mb-2 text-sm">Support</h4>
          <p className="text-xs">111 Bijoy sarani, Dhaka, Bangladesh.</p>
          <p className="text-xs mt-1">exclusive@gmail.com</p>
          <p className="text-xs mt-1">+88015-88888-9999</p>
        </div>

        {/* Account */}
        <div>
          <h4 className="font-bold mb-2 text-sm">Account</h4>
          <ul className="space-y-1 text-xs">
            <li>My Account</li>
            <li>Login / Register</li>
            <li>Cart</li>
            <li>Wishlist</li>
            <li>Shop</li>
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold mb-2 text-sm">Quick Links</h4>
          <ul className="space-y-1 text-xs">
            <li>Privacy Policy</li>
            <li>Terms Of Use</li>
            <li>FAQ</li>
            <li>Contact</li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center text-xs text-gray-400 mt-6 pb-6">
        Copyright © Rimel 2022. All rights reserved.
      </div>
    </footer>
  );
};

export default SubscribeFooter;
