import React from 'react';
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ product, showAddToCart, onAddToCart }) => {
  const navigate = useNavigate();

  // Function to format price in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  const handleAddToCart = (e) => {
    e.stopPropagation(); // Prevent navigation when clicking Add to Cart
    
    if (onAddToCart) {
      // Use the prop function from App.js (recommended)
      onAddToCart({
        productId: product.id.toString(),
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    } else {
      // Fallback to localStorage (for backward compatibility)
      const currentCart = JSON.parse(localStorage.getItem('cart')) || [];
      
      // Check if product already exists in cart
      const existingItemIndex = currentCart.findIndex(item => item.id === product.id);
      
      if (existingItemIndex >= 0) {
        // Update quantity if item exists
        currentCart[existingItemIndex].quantity += 1;
      } else {
        // Add new item to cart
        currentCart.push({
          ...product,
          quantity: 1,
          selectedSize: product.sizes && product.sizes.length > 0 ? product.sizes[0] : ''
        });
      }
      
      // Save updated cart to localStorage
      localStorage.setItem('cart', JSON.stringify(currentCart));
      
      // Dispatch event to update header cart count
      const cartUpdatedEvent = new Event('cartUpdated');
      window.dispatchEvent(cartUpdatedEvent);
    }
    
    // Show success message
    alert(`${product.name} added to cart!`);
  };

  return (
    <div 
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300 cursor-pointer"
      onClick={handleViewDetails}
    >
      {/* Product Image - FIXED CONTAINER */}
      <div className="h-48 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name}
          className="h-full w-full object-contain p-2"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="hidden w-full h-full items-center justify-center bg-gray-200">
          <span className="text-gray-400 text-sm">Product Image</span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg mb-2 text-gray-800">{product.name}</h3>
        <div className="flex items-center justify-between mb-3">
          <p className="text-gray-600 font-bold">{formatPrice(product.price)}</p>
          <div className="flex items-center">
            <div className="flex text-yellow-400">
              {'★'.repeat(Math.floor(product.rating))}
              {'☆'.repeat(5 - Math.floor(product.rating))}
            </div>
            <span className="text-gray-500 text-sm ml-1">({product.rating})</span>
          </div>
        </div>
        
        <p className="text-gray-500 text-sm mb-4">{product.category}</p>
        
        <div className="flex space-x-2">
          <button 
            onClick={handleViewDetails}
            className="flex-1 bg-gray-200 text-gray-700 py-2 px-4 rounded hover:bg-gray-300 transition duration-300 text-sm font-medium"
          >
            View Details
          </button>
          
          {showAddToCart && (
            <button 
              onClick={handleAddToCart}
              className="flex-1 bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700 transition duration-300 text-sm font-medium"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;