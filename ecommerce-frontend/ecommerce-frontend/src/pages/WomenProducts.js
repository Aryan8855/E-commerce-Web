import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const WomenProducts = () => {
  const [selectedCategory, setSelectedCategory] = useState('dress');

  const womenProducts = [
    // Dresses (8 products with d1.png to d8.png)
    {
      id: 101,
      name: "Elegant Evening Dress",
      price: 1200,
      image: "/l1.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.8,
      description: "Stunning elegant evening dress perfect for special occasions and formal events.",
      features: ["Premium Fabric", "Elegant Design", "Perfect Fit", "Evening Wear"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 102,
      name: "Summer Floral Dress",
      price: 450,
      image: "/l2.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.6,
      description: "Beautiful summer floral dress with light fabric and vibrant patterns.",
      features: ["Floral Pattern", "Light Fabric", "Summer Wear", "Comfortable"],
      sizes: ["XS", "S", "M", "L"]
    },
    {
      id: 103,
      name: "Cocktail Party Dress",
      price: 800,
      image: "/l3.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.7,
      description: "Chic cocktail party dress designed for social gatherings and parties.",
      features: ["Party Wear", "Chic Design", "Comfortable", "Elegant"],
      sizes: ["S", "M", "L"]
    },
    {
      id: 104,
      name: "Maxi Evening Gown",
      price: 1500,
      image: "/l4.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.9,
      description: "Luxurious maxi evening gown for formal events and special occasions.",
      features: ["Luxurious Fabric", "Maxi Length", "Evening Wear", "Elegant"],
      sizes: ["M", "L", "XL"]
    },
    {
      id: 105,
      name: "Casual Day Dress",
      price: 350,
      image: "/l5.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.4,
      description: "Comfortable casual day dress perfect for everyday wear and outings.",
      features: ["Casual Wear", "Comfortable", "Everyday Use", "Soft Fabric"],
      sizes: ["XS", "S", "M", "L", "XL"]
    },
    {
      id: 106,
      name: "Designer A-Line Dress",
      price: 950,
      image: "/l6.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.5,
      description: "Designer A-line dress with flattering silhouette and premium finish.",
      features: ["Designer", "A-Line Cut", "Flattering Fit", "Premium Quality"],
      sizes: ["S", "M", "L"]
    },
    {
      id: 107,
      name: "Office Formal Dress",
      price: 600,
      image: "/i7.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.3,
      description: "Professional office formal dress suitable for workplace and business meetings.",
      features: ["Professional", "Formal Wear", "Office Appropriate", "Comfortable"],
      sizes: ["XS", "S", "M", "L"]
    },
    {
      id: 108,
      name: "Beach Summer Dress",
      price: 280,
      image: "/i8.png",
      category: "dress",
      subcategory: "Women Fashion",
      rating: 4.2,
      description: "Light and airy beach summer dress perfect for vacations and casual outings.",
      features: ["Beach Wear", "Light Fabric", "Summer Dress", "Casual"],
      sizes: ["S", "M", "L", "XL"]
    },

    // Sarees (8 products with s1.png to s8.png)
    {
      id: 201,
      name: "Silk Kanjeevaram Saree",
      price: 2500,
      image: "/s1.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.9,
      description: "Authentic silk Kanjeevaram saree with traditional craftsmanship and rich zari work.",
      features: ["Pure Silk", "Traditional", "Zari Work", "Premium Quality"],
      sizes: ["One Size"]
    },
    {
      id: 202,
      name: "Banarasi Silk Saree",
      price: 1800,
      image: "/s2.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.8,
      description: "Luxurious Banarasi silk saree known for its intricate designs and fine silk.",
      features: ["Banarasi Silk", "Intricate Design", "Luxurious", "Fine Craftsmanship"],
      sizes: ["One Size"]
    },
    {
      id: 203,
      name: "Designer Georgette Saree",
      price: 1200,
      image: "/s3.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.7,
      description: "Elegant designer georgette saree with contemporary patterns and comfortable drape.",
      features: ["Georgette Fabric", "Designer", "Contemporary", "Comfortable Drape"],
      sizes: ["One Size"]
    },
    {
      id: 204,
      name: "Wedding Saree",
      price: 3500,
      image: "/s4.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.9,
      description: "Grand wedding saree with heavy embroidery and premium materials for special occasions.",
      features: ["Heavy Embroidery", "Wedding Wear", "Premium Materials", "Grand Look"],
      sizes: ["One Size"]
    },
    {
      id: 205,
      name: "Cotton Printed Saree",
      price: 600,
      image: "/s5.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.5,
      description: "Comfortable cotton printed saree perfect for daily wear and casual occasions.",
      features: ["Cotton Fabric", "Printed Design", "Daily Wear", "Comfortable"],
      sizes: ["One Size"]
    },
    {
      id: 206,
      name: "Party Wear Saree",
      price: 950,
      image: "/s6.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.6,
      description: "Stylish party wear saree with modern design and elegant appeal.",
      features: ["Party Wear", "Modern Design", "Elegant", "Stylish"],
      sizes: ["One Size"]
    },
    {
      id: 207,
      name: "Traditional Saree",
      price: 750,
      image: "/s7.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.4,
      description: "Beautiful traditional saree with classic patterns and cultural significance.",
      features: ["Traditional", "Classic Patterns", "Cultural", "Elegant"],
      sizes: ["One Size"]
    },
    {
      id: 208,
      name: "Embroidered Saree",
      price: 1400,
      image: "/s8.png",
      category: "saree",
      subcategory: "Women Fashion",
      rating: 4.7,
      description: "Exquisite embroidered saree with detailed handwork and premium finish.",
      features: ["Embroidered", "Handwork", "Premium Finish", "Detailed"],
      sizes: ["One Size"]
    },

    // Watches (8 products with lw1.png to lw8.png)
    {
      id: 301,
      name: "Elegant Rose Gold Watch",
      price: 1200,
      image: "/lw1.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.7,
      description: "Elegant rose gold watch with sophisticated design and reliable movement.",
      features: ["Rose Gold", "Elegant Design", "Reliable Movement", "Sophisticated"],
      sizes: ["Adjustable"]
    },
    {
      id: 302,
      name: "Diamond Dial Watch",
      price: 2500,
      image: "/lw2.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.9,
      description: "Luxury diamond dial watch with premium craftsmanship and exquisite design.",
      features: ["Diamond Dial", "Luxury", "Premium Craftsmanship", "Exquisite"],
      sizes: ["Adjustable"]
    },
    {
      id: 303,
      name: "Fashion Leather Watch",
      price: 800,
      image: "/lw3.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.5,
      description: "Fashionable leather watch with comfortable strap and modern design.",
      features: ["Leather Strap", "Fashionable", "Comfortable", "Modern Design"],
      sizes: ["Adjustable"]
    },
    {
      id: 304,
      name: "Luxury Gold Watch",
      price: 1800,
      image: "/lw4.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.8,
      description: "Luxury gold watch with premium materials and sophisticated timekeeping.",
      features: ["Gold Finish", "Luxury", "Premium Materials", "Sophisticated"],
      sizes: ["Adjustable"]
    },
    {
      id: 305,
      name: "Smart Fitness Watch",
      price: 950,
      image: "/lw5.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.6,
      description: "Smart fitness watch with health monitoring features and modern technology.",
      features: ["Smart Features", "Fitness Tracking", "Health Monitoring", "Modern"],
      sizes: ["Adjustable"]
    },
    {
      id: 306,
      name: "Classic Silver Watch",
      price: 1100,
      image: "/lw6.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.4,
      description: "Classic silver watch with timeless design and reliable performance.",
      features: ["Silver Finish", "Classic Design", "Timeless", "Reliable"],
      sizes: ["Adjustable"]
    },
    {
      id: 307,
      name: "Chronograph Watch",
      price: 1400,
      image: "/lw7.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.7,
      description: "Professional chronograph watch with multiple functions and sporty design.",
      features: ["Chronograph", "Multiple Functions", "Sporty Design", "Professional"],
      sizes: ["Adjustable"]
    },
    {
      id: 308,
      name: "Minimalist Watch",
      price: 650,
      image: "/lw8.png",
      category: "watch",
      subcategory: "Women Fashion",
      rating: 4.3,
      description: "Minimalist watch with clean design and essential timekeeping features.",
      features: ["Minimalist", "Clean Design", "Essential Features", "Simple"],
      sizes: ["Adjustable"]
    },

    // Jewelry (8 products with jw1.png to jw8.png)
    {
      id: 401,
      name: "Diamond Necklace Set",
      price: 5000,
      image: "/jw1.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.9,
      description: "Exquisite diamond necklace set with matching earrings and premium craftsmanship.",
      features: ["Diamond", "Necklace Set", "Premium Craftsmanship", "Matching Earrings"],
      sizes: ["Adjustable"]
    },
    {
      id: 402,
      name: "Gold Earrings",
      price: 1200,
      image: "/jw2.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.7,
      description: "Beautiful gold earrings with elegant design and comfortable wear.",
      features: ["Gold", "Elegant Design", "Comfortable Wear", "Beautiful"],
      sizes: ["One Size"]
    },
    {
      id: 403,
      name: "Pearl Bracelet",
      price: 800,
      image: "/jw3.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.6,
      description: "Classic pearl bracelet with timeless elegance and sophisticated look.",
      features: ["Pearl", "Classic", "Timeless Elegance", "Sophisticated"],
      sizes: ["Adjustable"]
    },
    {
      id: 404,
      name: "Statement Necklace",
      price: 950,
      image: "/jw4.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.5,
      description: "Bold statement necklace that adds glamour to any outfit.",
      features: ["Statement Piece", "Bold Design", "Glamorous", "Versatile"],
      sizes: ["Adjustable"]
    },
    {
      id: 405,
      name: "Designer Ring Set",
      price: 650,
      image: "/jw5.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.4,
      description: "Designer ring set with multiple pieces for versatile styling options.",
      features: ["Designer", "Ring Set", "Versatile Styling", "Multiple Pieces"],
      sizes: ["Adjustable"]
    },
    {
      id: 406,
      name: "Bridal Jewelry Set",
      price: 3500,
      image: "/jw6.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.8,
      description: "Complete bridal jewelry set for weddings and special ceremonial occasions.",
      features: ["Bridal Set", "Complete Set", "Ceremonial", "Special Occasion"],
      sizes: ["Adjustable"]
    },
    {
      id: 407,
      name: "Silver Anklet",
      price: 350,
      image: "/jw7.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.3,
      description: "Delicate silver anklet with charming design and comfortable fit.",
      features: ["Silver", "Delicate", "Charming Design", "Comfortable Fit"],
      sizes: ["Adjustable"]
    },
    {
      id: 408,
      name: "Gemstone Pendant",
      price: 750,
      image: "/jw8.png",
      category: "jewelry",
      subcategory: "Women Fashion",
      rating: 4.5,
      description: "Beautiful gemstone pendant with elegant chain and natural stones.",
      features: ["Gemstone", "Pendant", "Elegant Chain", "Natural Stones"],
      sizes: ["Adjustable"]
    }
  ];

  const categories = [
    { value: 'dress', label: 'Dresses' },
    { value: 'saree', label: 'Sarees' },
    { value: 'watch', label: 'Watches' },
    { value: 'jewelry', label: 'Jewelry' }
  ];

  const filteredProducts = womenProducts.filter(product => product.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-2">Women Fashion</h1>
        <p className="text-gray-600 mb-8">Discover our exclusive collection for women</p>

        {/* Filter Section */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-4">
            {categories.map(category => (
              <button
                key={category.value}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-lg font-medium transition duration-300 ${
                  selectedCategory === category.value
                    ? 'bg-pink-600 text-white shadow-lg'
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

export default WomenProducts;