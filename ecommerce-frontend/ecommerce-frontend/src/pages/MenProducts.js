import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const MenProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState('t-shirt');

  const menProducts = [
    // T-Shirts (8 products) - IDs 501-508
    {
      id: 501,
      name: "Line Polo T-shirt",
      price: 700,
      image: "/line_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.5,
      description: "Comfortable line polo t-shirt made from premium cotton fabric with perfect fit.",
      features: ["Premium Cotton", "Comfort Fit", "Multiple Colors", "Machine Washable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 502,
      name: "Simple Polo T-shirt",
      price: 500,
      image: "/simple_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.2,
      description: "Simple yet stylish polo t-shirt perfect for casual everyday wear.",
      features: ["100% Cotton", "Classic Design", "Comfortable", "Breathable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 503,
      name: "Rich Polo T-shirt",
      price: 650,
      image: "/rich_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.7,
      description: "Rich quality polo t-shirt with premium finish and elegant design.",
      features: ["Premium Fabric", "Rich Quality", "Elegant Design", "Durable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 504,
      name: "Mix Polo T-shirt",
      price: 550,
      image: "/mix_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.3,
      description: "Mixed design polo t-shirt with unique patterns and comfortable fit.",
      features: ["Mixed Design", "Unique Patterns", "Comfortable Fit", "Stylish"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 505,
      name: "Gray Polo T-shirt",
      price: 600,
      image: "/gray_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.6,
      description: "Classic gray polo t-shirt perfect for both casual and semi-formal occasions.",
      features: ["Classic Gray", "Versatile", "Semi-Formal", "Comfortable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 506,
      name: "Green Polo T-shirt",
      price: 750,
      image: "/green_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.8,
      description: "Vibrant green polo t-shirt with premium fabric and modern design.",
      features: ["Vibrant Green", "Premium Fabric", "Modern Design", "Comfortable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 507,
      name: "Blue Polo T-shirt",
      price: 450,
      image: "/blue_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.4,
      description: "Cool blue polo t-shirt perfect for summer and casual outings.",
      features: ["Cool Blue", "Summer Wear", "Casual", "Comfortable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 508,
      name: "Yellow Polo T-shirt",
      price: 480,
      image: "/collor_polo.png",
      category: "t-shirt",
      subcategory: "Men Fashion",
      rating: 4.1,
      description: "Bright yellow polo t-shirt for making a bold fashion statement.",
      features: ["Bright Yellow", "Bold Design", "Fashion Statement", "Comfortable"],
      sizes: ["S", "M", "L", "XL"]
    },

    // Jackets (8 products) - IDs 509-516
    {
      id: 509,
      name: "Leather Jacket",
      price: 1200,
      image: "/j1.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.6,
      description: "Premium leather jacket with classic design and durable construction.",
      features: ["Genuine Leather", "Classic Design", "Durable", "Warm"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 510,
      name: "Denim Jacket",
      price: 850,
      image: "/j2.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.3,
      description: "Classic denim jacket perfect for casual wear and layering.",
      features: ["Classic Denim", "Casual Wear", "Versatile", "Durable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 511,
      name: "Bomber Jacket",
      price: 950,
      image: "/j3.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.5,
      description: "Stylish bomber jacket with modern design and comfortable fit.",
      features: ["Bomber Style", "Modern Design", "Comfortable Fit", "Stylish"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 512,
      name: "Winter Jacket",
      price: 1500,
      image: "/j4.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.7,
      description: "Warm winter jacket with insulation for cold weather protection.",
      features: ["Winter Wear", "Insulated", "Warm", "Weather Protection"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 513,
      name: "Sports Jacket",
      price: 800,
      image: "/j5.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.2,
      description: "Lightweight sports jacket perfect for athletic activities and outdoor sports.",
      features: ["Sports Wear", "Lightweight", "Athletic", "Outdoor"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 514,
      name: "Casual Jacket",
      price: 700,
      image: "/j6.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.4,
      description: "Versatile casual jacket suitable for various occasions and outfits.",
      features: ["Casual Wear", "Versatile", "Comfortable", "Stylish"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 515,
      name: "Formal Blazer",
      price: 1800,
      image: "/j7.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.8,
      description: "Elegant formal blazer perfect for business meetings and special occasions.",
      features: ["Formal Wear", "Elegant", "Business Appropriate", "Premium Quality"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 516,
      name: "Rain Jacket",
      price: 600,
      image: "/j8.png",
      category: "jacket",
      subcategory: "Men Fashion",
      rating: 4.1,
      description: "Waterproof rain jacket with hood for protection during rainy weather.",
      features: ["Waterproof", "Rain Protection", "Hooded", "Lightweight"],
      sizes: ["S", "M", "L", "XL"]
    },

    // Pants (8 products) - IDs 517-524
    {
      id: 517,
      name: "Casual Jeans",
      price: 600,
      image: "/p1.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.2,
      description: "Comfortable casual jeans perfect for everyday wear and casual outings.",
      features: ["Casual Wear", "Comfortable", "Everyday Use", "Durable"],
      sizes: ["30", "32", "34", "36"]
    },
    {
      id: 518,
      name: "Formal Trousers",
      price: 800,
      image: "/p2.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.4,
      description: "Elegant formal trousers suitable for office wear and formal occasions.",
      features: ["Formal Wear", "Elegant", "Office Appropriate", "Comfortable"],
      sizes: ["30", "32", "34", "36"]
    },
    {
      id: 519,
      name: "Cargo Pants",
      price: 550,
      image: "/p3.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.1,
      description: "Practical cargo pants with multiple pockets for utility and style.",
      features: ["Cargo Style", "Multiple Pockets", "Practical", "Stylish"],
      sizes: ["30", "32", "34", "36"]
    },
    {
      id: 520,
      name: "Sport Pants",
      price: 450,
      image: "/p4.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.3,
      description: "Comfortable sport pants designed for athletic activities and workouts.",
      features: ["Sports Wear", "Comfortable", "Athletic", "Flexible"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 521,
      name: "Chino Pants",
      price: 700,
      image: "/p5.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.5,
      description: "Versatile chino pants perfect for smart casual and business casual outfits.",
      features: ["Chino Style", "Versatile", "Smart Casual", "Comfortable"],
      sizes: ["30", "32", "34", "36"]
    },
    {
      id: 522,
      name: "Jogger Pants",
      price: 500,
      image: "/p6.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.6,
      description: "Comfortable jogger pants with elastic cuffs for casual and athletic wear.",
      features: ["Jogger Style", "Elastic Cuffs", "Comfortable", "Casual"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 523,
      name: "Denim Jeans",
      price: 650,
      image: "/p8.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.2,
      description: "Classic denim jeans with comfortable fit and durable fabric.",
      features: ["Denim", "Classic", "Comfortable Fit", "Durable"],
      sizes: ["30", "32", "34", "36"]
    },
    {
      id: 524,
      name: "Linen Pants",
      price: 750,
      image: "/p7.png",
      category: "pant",
      subcategory: "Men Fashion",
      rating: 4.4,
      description: "Lightweight linen pants perfect for summer and warm weather.",
      features: ["Linen Fabric", "Lightweight", "Summer Wear", "Breathable"],
      sizes: ["30", "32", "34", "36"]
    },

    // Caps (8 products) - IDs 525-532
    {
      id: 525,
      name: "Baseball Cap",
      price: 250,
      image: "/c1.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.3,
      description: "Classic baseball cap with adjustable strap and comfortable fit.",
      features: ["Baseball Style", "Adjustable", "Comfortable", "Classic"],
      sizes: ["One Size"]
    },
    {
      id: 526,
      name: "Snapback Cap",
      price: 300,
      image: "/c2.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.0,
      description: "Modern snapback cap with flat brim and stylish design.",
      features: ["Snapback", "Flat Brim", "Stylish", "Modern"],
      sizes: ["One Size"]
    },
    {
      id: 527,
      name: "Sports Cap",
      price: 200,
      image: "/c3.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.2,
      description: "Lightweight sports cap perfect for athletic activities and outdoor sports.",
      features: ["Sports Wear", "Lightweight", "Athletic", "Outdoor"],
      sizes: ["One Size"]
    },
    {
      id: 528,
      name: "Designer Cap",
      price: 400,
      image: "/c4.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.5,
      description: "Premium designer cap with unique patterns and high-quality materials.",
      features: ["Designer", "Premium Quality", "Unique Patterns", "High-Quality"],
      sizes: ["One Size"]
    },
    {
      id: 529,
      name: "Bucket Hat",
      price: 350,
      image: "/c5.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.1,
      description: "Fashionable bucket hat perfect for summer and beach outings.",
      features: ["Bucket Style", "Fashionable", "Summer Wear", "Beach"],
      sizes: ["One Size"]
    },
    {
      id: 530,
      name: "Beanie Cap",
      price: 180,
      image: "/c6.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.3,
      description: "Warm beanie cap perfect for winter and cold weather protection.",
      features: ["Beanie Style", "Warm", "Winter Wear", "Comfortable"],
      sizes: ["One Size"]
    },
    {
      id: 531,
      name: "Golf Cap",
      price: 320,
      image: "/c7.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.4,
      description: "Professional golf cap with visor for sun protection during sports.",
      features: ["Golf Style", "Professional", "Sun Protection", "Sports"],
      sizes: ["One Size"]
    },
    {
      id: 532,
      name: "Fashion Cap",
      price: 280,
      image: "/c1.png",
      category: "cap",
      subcategory: "Men Fashion",
      rating: 4.2,
      description: "Trendy fashion cap with modern design for stylish everyday wear.",
      features: ["Fashion", "Trendy", "Modern Design", "Stylish"],
      sizes: ["One Size"]
    },

    // Watches (8 products) - IDs 533-540
    {
      id: 533,
      name: "Classic Analog Watch",
      price: 1500,
      image: "/w1.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.7,
      description: "Elegant classic analog watch with leather strap and precise movement.",
      features: ["Analog", "Leather Strap", "Classic", "Precise Movement"],
      sizes: ["Adjustable"]
    },
    {
      id: 534,
      name: "Luxury Chronograph",
      price: 2500,
      image: "/w2.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.9,
      description: "Premium luxury chronograph watch with multiple functions and exquisite design.",
      features: ["Chronograph", "Luxury", "Multiple Functions", "Exquisite Design"],
      sizes: ["Adjustable"]
    },
    {
      id: 535,
      name: "Smart Digital Watch",
      price: 1200,
      image: "/w3.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.6,
      description: "Modern smart digital watch with advanced features and connectivity.",
      features: ["Smart Watch", "Digital", "Advanced Features", "Connectivity"],
      sizes: ["Adjustable"]
    },
    {
      id: 536,
      name: "Sport Fitness Watch",
      price: 1800,
      image: "/w4.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.8,
      description: "Professional sport fitness watch with health monitoring and activity tracking.",
      features: ["Sports", "Fitness Tracking", "Health Monitoring", "Activity Tracking"],
      sizes: ["Adjustable"]
    },
    {
      id: 537,
      name: "Elegant Dress Watch",
      price: 800,
      image: "/w5.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.3,
      description: "Sophisticated elegant dress watch perfect for formal occasions.",
      features: ["Dress Watch", "Sophisticated", "Formal", "Elegant"],
      sizes: ["Adjustable"]
    },
    {
      id: 538,
      name: "Professional Diver Watch",
      price: 2200,
      image: "/w6.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.7,
      description: "Professional diver watch with water resistance and robust construction.",
      features: ["Diver Watch", "Water Resistant", "Professional", "Robust"],
      sizes: ["Adjustable"]
    },
    {
      id: 539,
      name: "Modern Smartwatch",
      price: 1900,
      image: "/w7.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.5,
      description: "Modern smartwatch with touchscreen and smart features for daily use.",
      features: ["Smartwatch", "Touchscreen", "Modern", "Daily Use"],
      sizes: ["Adjustable"]
    },
    {
      id: 540,
      name: "Vintage Pilot Watch",
      price: 2100,
      image: "/w8.png",
      category: "watch",
      subcategory: "Men Fashion",
      rating: 4.4,
      description: "Vintage pilot watch with classic aviation design and reliable mechanism.",
      features: ["Pilot Watch", "Vintage", "Aviation Design", "Reliable"],
      sizes: ["Adjustable"]
    }
  ];

  const categories = [
    { value: 't-shirt', label: 'T-Shirts' },
    { value: 'jacket', label: 'Jackets' },
    { value: 'pant', label: 'Pants' },
    { value: 'cap', label: 'Caps' },
    { value: 'watch', label: 'Watches' }
  ];

  const filteredProducts = menProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">Men Fashion</h1>
        <p className="text-gray-600 mb-8">Discover our collection of men's fashion</p>

        {/* Filter Section */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-lg font-medium transition duration-300 ${
                  selectedCategory === category.value
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
                }`}
              >
                {category.label}
              </button>
            ))}
          </div>
        </div>

        {/* Products Count */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredProducts.length} {categories.find(cat => cat.value === selectedCategory)?.label}
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} showAddToCart={true} />
          ))}
        </div>

        {/* No Products Message */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No products found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default MenProducts;