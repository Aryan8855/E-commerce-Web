import React from 'react';
import ProductCard from '../components/ProductCard';
import { useNavigate } from 'react-router-dom';

const Home = ({ onAddToCart }) => {
  const navigate = useNavigate();

  // Sample categories data with image icons - NOW ONLY 2 CATEGORIES
  const categories = [
    {
      id: 1,
      name: "Women Fashion",
      image: "/woman.png",
      description: "Trendy women's clothing",
      route: "/women-products"
    },
    {
      id: 2,
      name: "Men Fashion",
      image: "/man.png",
      description: "Stylish men's apparel and More !",
      route: "/men-products"
    }
  ];

  // Updated products data - ONLY MEN & WOMEN PRODUCTS + 3 NEW PRODUCTS
  const featuredProducts = [
    // Men Fashion Products
    {
      id: 1,
      name: "Line Polo T-shirt",
      price: 700,
      image: "/line_polo.png",
      category: "Men Fashion",
      rating: 4.5,
      description: "Comfortable line polo t-shirt made from premium cotton fabric.",
      features: ["Premium Cotton", "Comfort Fit", "Multiple Colors"]
    },
    {
      id: 2,
      name: "Simple Polo T-shirt",
      price: 500,
      image: "/simple_polo.png",
      category: "Men Fashion",
      rating: 4.2,
      description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"]
    },
    {
      id: 4,
      name: "Traditional Punjabi",
      price: 699.99,
      image: "/l1.png",
      category: "Men Fashion",
      rating: 4.8,
      description: "Traditional Punjabi outfit with elegant embroidery.",
      features: ["Traditional Design", "Embroidered", "Comfortable Fabric"]
    },
    {
      id: 9,
      name: "Traditional Punjabi",
      price: 1200.00,
      image: "/l4.png",
      category: "Women Fashion",
      rating: 4.5,
      description: "Premium leather shoes for men with comfortable fit.",
      features: ["Genuine Leather", "Comfort Fit", "Durable Sole"]
    },

    // Women Fashion Products
    {
      id: 3,
      name: "Rich Polo T-shirt",
      price: 49.99,
      image: "/rich_polo.png",
      category: "Women Fashion",
      rating: 4.7,
      description: "Rich quality polo t-shirt for women with elegant design.",
      features: ["Premium Fabric", "Elegant Design", "Perfect Fit"]
    },
    {
      id: 5,
      name: "Elegant Dress",
      price: 960.00,
      image: "/l2.png",
      category: "Women Fashion",
      rating: 4.6,
      description: "Elegant dress perfect for special occasions and parties.",
      features: ["Elegant Design", "Party Wear", "Comfortable Fabric"]
    },
    {
      id: 6,
      name: "Light Green Dress",
      price: 1960.00,
      image: "/l3.png",
      category: "Women Fashion",
      rating: 4.4,
      description: "Beautiful light green dress with modern design.",
      features: ["Modern Design", "Light Fabric", "Trendy Color"]
    },
    {
      id: 8,
      name: "Polo T-Shirt",
      price: 750.00,
      image: "/gray_polo.png",
      category: "Women Fashion",
      rating: 4.7,
     description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"]
    },
    {
      id: 12,
      name: "Green Polo T-Shirt",
      price: 299.99,
      image: "/green_polo.png",
      category: "Women Fashion",
      rating: 4.9,
      description: "Designer handbag with multiple compartments and elegant look.",
      features: ["Designer", "Multiple Compartments", "Elegant Look"]
    },

    // NEW ADDED PRODUCTS - 3 MORE ITEMS
    {
      id: 13,
      name: "white Polo",
      price: 850.00,
      image: "/collor_polo.png",
      category: "Men Fashion",
      rating: 4.6,
     description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"]
    },
    {
      id: 14,
      name: "Full T-Shirt",
      price: 1200.00,
      image: "/line_polo.png",
      category: "Women Fashion",
      rating: 4.8,
     description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"]
    },
    {
      id: 15,
      name: "Traditional Punjabi",
      price: 650.00,
      image: "/i7.png",
      category: "Men Fashion",
      rating: 4.4,
     description: "Premium leather shoes for men with comfortable fit.",
      features: ["Genuine Leather", "Comfort Fit", "Durable Sole"]
    }
  ];

  const handleExploreClick = (route) => {
    navigate(route);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-4">Welcome to Our E-Commerce Store</h1>
          <p className="text-xl mb-8">Discover amazing products at great prices</p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition duration-300">
            Shop Now
          </button>
        </div>
      </section>

      {/* Categories Section - NOW CENTERED WITH 2 COLUMNS */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Shop by Category</h2>
          <div className="flex justify-center">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-2xl">
              {categories.map(category => (
                <div
                  key={category.id}
                  className="bg-gray-100 rounded-xl p-8 text-center cursor-pointer hover:shadow-xl transition duration-300 transform hover:-translate-y-2 border border-gray-200"
                >
                  <div className="w-24 h-24 bg-gradient-to-r from-pink-500 to-red-500 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden shadow-lg">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-16 h-16 object-contain"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'block';
                      }}
                    />
                    <span className="text-white text-2xl font-bold hidden">
                      {category.name.charAt(0)}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-gray-800">{category.name}</h3>
                  <p className="text-gray-600 mb-6">{category.description}</p>
                  <button
                    onClick={() => handleExploreClick(category.route)}
                    className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-purple-700 transition duration-300 font-semibold shadow-md"
                  >
                    Explore Collection
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id} 
                product={product} 
                showAddToCart={true}
                onAddToCart={onAddToCart} // Added this line - Cart functionality
              />
            ))}
          </div>
        </div>
      </section>

      {/* Additional Sections */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-8">Why Shop With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <div className="w-16 h-16 bg-green-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🚚</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Free Shipping</h3>
              <p className="text-gray-600">Free shipping on orders over $50</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-blue-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">🔒</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Secure Payment</h3>
              <p className="text-gray-600">Your payment information is safe with us</p>
            </div>
            <div className="p-6">
              <div className="w-16 h-16 bg-purple-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-white text-2xl">↩️</span>
              </div>
              <h3 className="text-xl font-semibold mb-2">Easy Returns</h3>
              <p className="text-gray-600">30-day return policy for all items</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;