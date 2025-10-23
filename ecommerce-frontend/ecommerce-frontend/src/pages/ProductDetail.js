import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState('');

  // Function to format price in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // ALL PRODUCTS FROM HOME.JS + WOMENPRODUCTS.JS + MENPRODUCTS.JS
  const allProducts = [
    // Home.js Products (IDs 1-15)
    {
      id: 1,
      name: "Line Polo T-shirt",
      price: 700,
      image: "/line_polo.png",
      category: "Men Fashion",
      rating: 4.5,
      description: "Comfortable line polo t-shirt made from premium cotton fabric. Perfect for casual wear and daily use.",
      features: ["Premium Cotton", "Comfort Fit", "Multiple Colors", "Machine Washable"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 2,
      name: "Simple Polo T-shirt",
      price: 500,
      image: "/simple_polo.png",
      category: "Men Fashion",
      rating: 4.2,
      description: "Simple yet stylish polo t-shirt for casual wear. Made from 100% cotton for maximum comfort.",
      features: ["100% Cotton", "Machine Wash", "Classic Design", "Breathable Fabric"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 3,
      name: "Rich Polo T-shirt",
      price: 49.99,
      image: "/rich_polo.png",
      category: "Women Fashion",
      rating: 4.7,
      description: "Rich quality polo t-shirt for women with elegant design. Perfect for everyday casual wear.",
      features: ["Premium Fabric", "Elegant Design", "Perfect Fit", "Soft Material"],
      sizes: ["XS", "S", "M", "L"]
    },
    {
      id: 4,
      name: "Traditional Punjabi",
      price: 699.99,
      image: "/l1.png",
      category: "Men Fashion",
      rating: 4.8,
      description: "Traditional Punjabi outfit with elegant embroidery. Perfect for cultural events and celebrations.",
      features: ["Traditional Design", "Embroidered", "Comfortable Fabric", "Handcrafted"],
      sizes: ["M", "L", "XL"]
    },
    {
      id: 5,
      name: "Elegant Dress",
      price: 960.00,
      image: "/l2.png",
      category: "Women Fashion",
      rating: 4.6,
      description: "Elegant dress perfect for special occasions and parties. Features beautiful design and comfortable fit.",
      features: ["Elegant Design", "Party Wear", "Comfortable Fabric", "Flowy Silhouette"],
      sizes: ["S", "M", "L"]
    },
    {
      id: 6,
      name: "Light Green Dress",
      price: 1960.00,
      image: "/l3.png",
      category: "Women Fashion",
      rating: 4.4,
      description: "Beautiful light green dress with modern design. Perfect for summer parties and casual outings.",
      features: ["Modern Design", "Light Fabric", "Trendy Color", "Comfortable Fit"],
      sizes: ["XS", "S", "M", "L"]
    },
    {
      id: 8,
      name: "Polo T-Shirt",
      price: 750.00,
      image: "/gray_polo.png",
      category: "Women Fashion",
      rating: 4.7,
     description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 9,
      name: "Traditional Punjabi",
      price: 1200.00,
      image: "/l4.png",
      category: "Women Fashion",
      rating: 4.5,
      description: "Traditional Punjabi outfit with elegant embroidery. Perfect for cultural events and celebrations.",
      features: ["Traditional Design", "Embroidered", "Comfortable Fabric", "Handcrafted"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 12,
      name: "Green PoloT-shirt",
      price: 299.99,
      image: "/green_polo.png",
      category: "Men Fashion",
      rating: 4.9,
       description: "Simple yet stylish polo t-shirt for casual wear. Made from 100% cotton for maximum comfort.",
      features: ["100% Cotton", "Machine Wash", "Classic Design", "Breathable Fabric"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 13,
      name: "white Polo",
      price: 850.00,
      image: "/collor_polo.png",
      category: "Men Fashion",
      rating: 4.6,
      description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"],
      sizes: ["S", "M", "L", "XL"]
    },
    {
      id: 14,
      name: "Full T-Shirt",
      price: 1200.00,
      image: "/line_polo.png",
      category: "Women Fashion",
      rating: 4.8,
      description: "Simple yet stylish polo t-shirt for casual wear.",
      features: ["100% Cotton", "Machine Wash", "Classic Design"],
      sizes: ["XS", "S", "M", "L"]
    },
    {
      id: 15,
      name: "Traditional Punjabi",
      price: 650.00,
      image: "/i7.png",
      category: "Men Fashion",
      rating: 4.4,
      description: "Premium leather shoes for men with comfortable fit.",
      features: ["Genuine Leather", "Comfort Fit", "Durable Sole"],
      sizes: ["8", "9", "10", "11"]
    },

    // WomenProducts.js - Dresses (IDs 101-108)
    {
      id: 101,
      name: "Elegant Evening Dress",
      price: 1200,
      image: "/l1.png",
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
      rating: 4.2,
      description: "Light and airy beach summer dress perfect for vacations and casual outings.",
      features: ["Beach Wear", "Light Fabric", "Summer Dress", "Casual"],
      sizes: ["S", "M", "L", "XL"]
    },

    // WomenProducts.js - Sarees (IDs 201-208)
    {
      id: 201,
      name: "Silk Kanjeevaram Saree",
      price: 2500,
      image: "/s1.png",
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
      rating: 4.7,
      description: "Exquisite embroidered saree with detailed handwork and premium finish.",
      features: ["Embroidered", "Handwork", "Premium Finish", "Detailed"],
      sizes: ["One Size"]
    },

    // WomenProducts.js - Watches (IDs 301-308)
    {
      id: 301,
      name: "Elegant Rose Gold Watch",
      price: 1200,
      image: "/lw1.png",
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
      rating: 4.3,
      description: "Minimalist watch with clean design and essential timekeeping features.",
      features: ["Minimalist", "Clean Design", "Essential Features", "Simple"],
      sizes: ["Adjustable"]
    },

    // WomenProducts.js - Jewelry (IDs 401-408)
    {
      id: 401,
      name: "Diamond Necklace Set",
      price: 5000,
      image: "/jw1.png",
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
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
      category: "Women Fashion",
      rating: 4.5,
      description: "Beautiful gemstone pendant with elegant chain and natural stones.",
      features: ["Gemstone", "Pendant", "Elegant Chain", "Natural Stones"],
      sizes: ["Adjustable"]
    },

    // MenProducts.js - T-Shirts (IDs 501-508)
    {
      id: 501,
      name: "Line Polo T-shirt",
      price: 700,
      image: "/line_polo.png",
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
      rating: 4.1,
      description: "Bright yellow polo t-shirt for making a bold fashion statement.",
      features: ["Bright Yellow", "Bold Design", "Fashion Statement", "Comfortable"],
      sizes: ["S", "M", "L", "XL"]
    },

    // MenProducts.js - Jackets (IDs 509-516)
    {
      id: 509,
      name: "Leather Jacket",
      price: 1200,
      image: "/j1.png",
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
      rating: 4.1,
      description: "Waterproof rain jacket with hood for protection during rainy weather.",
      features: ["Waterproof", "Rain Protection", "Hooded", "Lightweight"],
      sizes: ["S", "M", "L", "XL"]
    },

    // MenProducts.js - Pants (IDs 517-524)
    {
      id: 517,
      name: "Casual Jeans",
      price: 600,
      image: "/p1.png",
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
      rating: 4.4,
      description: "Lightweight linen pants perfect for summer and warm weather.",
      features: ["Linen Fabric", "Lightweight", "Summer Wear", "Breathable"],
      sizes: ["30", "32", "34", "36"]
    },

    // MenProducts.js - Caps (IDs 525-532)
    {
      id: 525,
      name: "Baseball Cap",
      price: 250,
      image: "/c1.png",
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
      rating: 4.2,
      description: "Trendy fashion cap with modern design for stylish everyday wear.",
      features: ["Fashion", "Trendy", "Modern Design", "Stylish"],
      sizes: ["One Size"]
    },

    // MenProducts.js - Watches (IDs 533-540)
    {
      id: 533,
      name: "Classic Analog Watch",
      price: 1500,
      image: "/w1.png",
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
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
      category: "Men Fashion",
      rating: 4.4,
      description: "Vintage pilot watch with classic aviation design and reliable mechanism.",
      features: ["Pilot Watch", "Vintage", "Aviation Design", "Reliable"],
      sizes: ["Adjustable"]
    }
  ];

  const product = allProducts.find(p => p.id === parseInt(id));

  const handleAddToCart = () => {
    if (!product) return;

    // Get current cart from localStorage
    const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart with same size
    const existingItemIndex = currentCart.findIndex(item => 
      item.id === product.id && item.selectedSize === selectedSize
    );
    
    if (existingItemIndex >= 0) {
      // Update quantity if item exists
      currentCart[existingItemIndex].quantity += quantity;
    } else {
      // Add new item to cart
      const cartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
        rating: product.rating,
        quantity: quantity,
        selectedSize: selectedSize || (product.sizes && product.sizes.length > 0 ? product.sizes[0] : '')
      };
      currentCart.push(cartItem);
    }
    
    // Save updated cart to localStorage
    localStorage.setItem('cart', JSON.stringify(currentCart));
    console.log('Cart updated:', currentCart);
    
    // Dispatch event to update header cart count
    const cartUpdatedEvent = new Event('cartUpdated');
    window.dispatchEvent(cartUpdatedEvent);
    
    // Show success message
    alert(`${quantity} ${product.name}(s) added to cart!`);
    
    // Reset quantity
    setQuantity(1);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    // Navigate to cart page after adding
    setTimeout(() => {
      navigate('/cart');
    }, 100);
  };

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-6">The product you're looking for doesn't exist.</p>
          <button 
            onClick={() => navigate('/')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            Go Back Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="text-sm text-gray-500 mb-8">
          <button 
            onClick={() => navigate(-1)}
            className="hover:text-gray-700 flex items-center text-blue-600"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Products
          </button>
        </nav>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            {/* Product Image */}
            <div className="flex justify-center items-center">
              <div className="w-full max-w-md bg-gray-100 rounded-lg p-4">
                <div className="h-96 flex items-center justify-center overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="h-full w-full object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-full items-center justify-center bg-gray-200 rounded-lg">
                    <span className="text-gray-500">Product Image: {product.name}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-sm text-blue-600 bg-blue-100 px-3 py-1 rounded-full">
                  {product.category}
                </span>
                <h1 className="text-3xl font-bold mt-4 text-gray-800">{product.name}</h1>
                
                <div className="flex items-center mt-4">
                  <div className="flex text-yellow-400 text-xl">
                    {'★'.repeat(Math.floor(product.rating))}
                    {'☆'.repeat(5 - Math.floor(product.rating))}
                  </div>
                  <span className="text-gray-600 ml-2">({product.rating})</span>
                </div>

                <p className="text-2xl font-bold text-gray-900 mt-6">{formatPrice(product.price)}</p>

                <p className="text-gray-600 mt-6 leading-relaxed">
                  {product.description}
                </p>

                {/* Size Selection */}
                {product.sizes && product.sizes.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold mb-3">Size:</h3>
                    <div className="flex flex-wrap gap-2">
                      {product.sizes.map(size => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`px-4 py-2 border rounded-lg transition duration-300 ${
                            selectedSize === size
                              ? 'border-blue-500 bg-blue-500 text-white'
                              : 'border-gray-300 hover:border-blue-500 hover:text-blue-600'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Features */}
                <div className="mt-6">
                  <h3 className="text-lg font-semibold mb-3">Key Features:</h3>
                  <ul className="space-y-2">
                    {product.features && product.features.map((feature, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-4">
                  <label className="text-gray-700 font-medium">Quantity:</label>
                  <div className="flex items-center border border-gray-300 rounded-lg">
                    <button 
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      -
                    </button>
                    <span className="px-4 py-2 border-x border-gray-300 min-w-12 text-center">{quantity}</span>
                    <button 
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 py-2 text-gray-600 hover:bg-gray-100"
                    >
                      +
                    </button>
                  </div>
                </div>
                
                <div className="flex space-x-4">
                  <button 
                    onClick={handleAddToCart}
                    className="flex-1 bg-blue-600 text-white py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
                  >
                    Add to Cart
                  </button>
                  <button 
                    onClick={handleBuyNow}
                    className="flex-1 bg-green-600 text-white py-3 px-6 rounded-lg hover:bg-green-700 transition duration-300 font-semibold"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6">Product Information</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">Shipping & Returns</h3>
              <p className="text-gray-600">Free shipping on orders over ₹999. 30-day return policy for all items.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quality Guarantee</h3>
              <p className="text-gray-600">We guarantee the highest quality materials and craftsmanship.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;