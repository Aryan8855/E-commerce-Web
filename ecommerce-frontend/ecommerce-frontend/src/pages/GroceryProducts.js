import React from 'react';
import ProductCard from '../components/ProductCard';

const GroceryProducts = () => {
  const groceryProducts = [
    {
      id: 29,
      name: "Fresh Apples",
      price: 120,
      image: "/images/apples.jpg",
      category: "Grocery",
      rating: 4.8
    },
    {
      id: 30,
      name: "Organic Milk",
      price: 80,
      image: "/images/milk.jpg",
      category: "Grocery",
      rating: 4.6
    },
    {
      id: 31,
      name: "Whole Wheat Bread",
      price: 45,
      image: "/images/bread.jpg",
      category: "Grocery",
      rating: 4.4
    },
    {
      id: 32,
      name: "Fresh Vegetables",
      price: 150,
      image: "/images/vegetables.jpg",
      category: "Grocery",
      rating: 4.7
    },
    {
      id: 33,
      name: "Basmati Rice",
      price: 200,
      image: "/images/rice.jpg",
      category: "Grocery",
      rating: 4.5
    },
    {
      id: 34,
      name: "Olive Oil",
      price: 350,
      image: "/images/olive-oil.jpg",
      category: "Grocery",
      rating: 4.6
    },
    {
      id: 35,
      name: "Fresh Eggs",
      price: 60,
      image: "/images/eggs.jpg",
      category: "Grocery",
      rating: 4.9
    },
    {
      id: 36,
      name: "Coffee Beans",
      price: 280,
      image: "/images/coffee.jpg",
      category: "Grocery",
      rating: 4.7
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Grocery Products</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {groceryProducts.map(product => (
            <ProductCard key={product.id} product={product} showAddToCart={true} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default GroceryProducts;