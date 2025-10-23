import React from 'react';
import ProductCard from '../components/ProductCard';

const ElectronicsProducts = () => {
  const electronicsProducts = [
    {
      id: 37,
      name: "RGB Liquid CPU Cooler",
      price: 1960,
      image: "/images/cooler.jpg",
      category: "Electronics",
      rating: 4.8
    },
    {
      id: 38,
      name: "GPII Shooter USB Gamepad",
      price: 550,
      image: "/images/gamepad.jpg",
      category: "Electronics",
      rating: 4.3
    },
    {
      id: 39,
      name: "Wireless Headphones",
      price: 899,
      image: "/images/headphones.jpg",
      category: "Electronics",
      rating: 4.6
    },
    {
      id: 40,
      name: "Smartphone",
      price: 2599,
      image: "/images/phone.jpg",
      category: "Electronics",
      rating: 4.9
    },
    {
      id: 41,
      name: "Gaming Laptop",
      price: 4500,
      image: "/images/laptop.jpg",
      category: "Electronics",
      rating: 4.8
    },
    {
      id: 42,
      name: "Smart Watch",
      price: 1200,
      image: "/images/smartwatch.jpg",
      category: "Electronics",
      rating: 4.5
    },
    {
      id: 43,
      name: "Bluetooth Speaker",
      price: 650,
      image: "/images/speaker.jpg",
      category: "Electronics",
      rating: 4.4
    },
    {
      id: 44,
      name: "Digital Camera",
      price: 3200,
      image: "/images/camera.jpg",
      category: "Electronics",
      rating: 4.7
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Electronics</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {electronicsProducts.map(product => (
            <ProductCard key={product.id} product={product} showAddToCart={true} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ElectronicsProducts;