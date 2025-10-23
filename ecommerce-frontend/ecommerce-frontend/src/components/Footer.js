// src/components/Footer.js
import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Exclusive Brand */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Exclusive</h3>
            <h4 className="font-semibold mb-2">Subscribe</h4>
            <p className="text-gray-400 mb-4">Get 10% off your first order</p>
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button className="bg-blue-600 px-4 py-2 rounded-r-lg hover:bg-blue-700">
                →
              </button>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <p className="text-gray-400 mb-2">
              I'll Bijby sarani, Dhaka, DH 1515, Bangladesh.
            </p>
            <p className="text-gray-400 mb-2">exclusive@gmail.com</p>
            <p className="text-gray-400">+88015-88888-9999</p>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-semibold mb-4">Account</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/login" className="hover:text-white">My Account</a></li>
              <li><a href="/login" className="hover:text-white">Login / Register</a></li>
              <li><a href="/cart" className="hover:text-white">Cart</a></li>
              <li><a href="#" className="hover:text-white">Wishlist</a></li>
              <li><a href="/" className="hover:text-white">Shop</a></li>
            </ul>
          </div>

          {/* Quick Link & Download App */}
          <div>
            <h4 className="font-semibold mb-4">Quick Link</h4>
            <ul className="space-y-2 text-gray-400 mb-6">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms Of Use</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="/contact" className="hover:text-white">Contact</a></li>
            </ul>
            
            <h4 className="font-semibold mb-4">Download App</h4>
            <p className="text-gray-400 mb-2">Save $3 with App New User Only</p>
            <div className="flex space-x-2">
              {/* ADD APP STORE AND GOOGLE PLAY BADGES HERE */}
              <div className="bg-gray-800 w-24 h-8 rounded flex items-center justify-center text-xs">
                App Store
              </div>
              <div className="bg-gray-800 w-24 h-8 rounded flex items-center justify-center text-xs">
                Google Play
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>© Copyright Rimel 2022. All right reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;