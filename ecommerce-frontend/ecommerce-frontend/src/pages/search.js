import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';

// Sample products data (you can replace this with your actual products data)
const allProducts = [
  // Men Fashion Products
  {
    id: 1,
    name: "Classic Line Polo T-Shirt",
    price: 1299,
    image: "/line_polo.png",
    category: "Men Fashion",
    rating: 4.5,
    description: "Premium cotton polo t-shirt with classic line design.",
    features: ["100% Premium Cotton", "Comfort Fit", "Multiple Colors"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 2,
    name: "Essential Basic Polo T-Shirt",
    price: 899,
    image: "/simple_polo.png",
    category: "Men Fashion",
    rating: 4.2,
    description: "Simple and versatile polo t-shirt for everyday comfort.",
    features: ["100% Cotton", "Classic Design", "Breathable Fabric"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 3,
    name: "Premium Rich Polo T-Shirt",
    price: 799,
    image: "/rich_polo.png",
    category: "Women Fashion",
    rating: 4.7,
    description: "Luxurious rich polo t-shirt for women with elegant design.",
    features: ["Premium Fabric", "Elegant Design", "Perfect Fit"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 4,
    name: "Traditional Punjabi Kurta",
    price: 2499,
    image: "/l1.png",
    category: "Men Fashion",
    rating: 4.8,
    description: "Authentic traditional Punjabi kurta with intricate embroidery.",
    features: ["Traditional Design", "Hand Embroidery", "Comfortable Cotton"],
    sizes: ["M", "L", "XL"]
  },
  {
    id: 5,
    name: "Elegant Party Dress",
    price: 3599,
    image: "/l2.png",
    category: "Women Fashion",
    rating: 4.6,
    description: "Stunning elegant dress perfect for parties and special occasions.",
    features: ["Elegant Design", "Party Wear", "Comfortable Fabric"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 6,
    name: "Light Green Summer Dress",
    price: 6999,
    image: "/l3.png",
    category: "Women Fashion",
    rating: 4.4,
    description: "Beautiful light green summer dress with modern design.",
    features: ["Modern Design", "Light Fabric", "Summer Wear"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 8,
    name: "Quilted Satin Jacket",
    price: 2799,
    image: "/gray_polo.png",
    category: "Women Fashion",
    rating: 4.7,
    description: "Stylish quilted satin jacket with premium finish.",
    features: ["Premium Satin", "Quilted Design", "Comfortable Fit"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 9,
    name: "Designer Punjabi Suit",
    price: 4499,
    image: "/l4.png",
    category: "Women Fashion",
    rating: 4.5,
    description: "Elegant designer Punjabi suit with detailed embroidery.",
    features: ["Designer Wear", "Heavy Embroidery", "Premium Fabric"],
    sizes: ["S", "M", "L"]
  },
  {
    id: 12,
    name: "Designer Leather Handbag",
    price: 3499,
    image: "/green_polo.png",
    category: "Women Fashion",
    rating: 4.9,
    description: "Elegant designer handbag with multiple compartments.",
    features: ["Genuine Leather", "Multiple Compartments", "Elegant Look"],
    sizes: ["One Size"]
  },
  {
    id: 13,
    name: "Classic Denim Jacket",
    price: 3199,
    image: "/collor_polo.png",
    category: "Men Fashion",
    rating: 4.6,
    description: "Classic denim jacket with vintage wash and comfortable fit.",
    features: ["Classic Denim", "Vintage Wash", "Comfortable Fit"],
    sizes: ["S", "M", "L", "XL"]
  },
  {
    id: 14,
    name: "Floral Summer Maxi Dress",
    price: 4499,
    image: "/line_polo.png",
    category: "Women Fashion",
    rating: 4.8,
    description: "Beautiful floral summer maxi dress with elegant pattern.",
    features: ["Floral Pattern", "Light Fabric", "Summer Wear"],
    sizes: ["XS", "S", "M", "L"]
  },
  {
    id: 15,
    name: "Casual Sports Sneakers",
    price: 2399,
    image: "/i7.png",
    category: "Men Fashion",
    rating: 4.4,
    description: "Comfortable casual sneakers for everyday wear.",
    features: ["Comfortable", "Modern Design", "Everyday Wear"],
    sizes: ["8", "9", "10", "11"]
  }
];

const SearchResults = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchResults, setSearchResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  // Function to format price in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  // Search function
  const performSearch = (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      setLoading(false);
      return;
    }

    const searchTerm = query.toLowerCase().trim();
    
    const results = allProducts.filter(product => {
      const searchableText = `
        ${product.name.toLowerCase()}
        ${product.category.toLowerCase()}
        ${product.description.toLowerCase()}
        ${product.features.join(' ').toLowerCase()}
      `;
      
      return searchableText.includes(searchTerm);
    });

    setSearchResults(results);
    setLoading(false);
  };

  useEffect(() => {
    const searchParams = new URLSearchParams(location.search);
    const query = searchParams.get('q') || '';
    setSearchQuery(query);
    
    setLoading(true);
    
    // Simulate API call delay
    const timer = setTimeout(() => {
      performSearch(query);
    }, 500);

    return () => clearTimeout(timer);
  }, [location.search]);

  const handleNewSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Searching for products...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const searchParams = new URLSearchParams(location.search);
  const currentQuery = searchParams.get('q') || '';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Search Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-4">
              Search Results
            </h1>
            
            {/* Search Box */}
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <form onSubmit={handleNewSearch} className="flex space-x-4">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for products, categories, features..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold"
                >
                  Search
                </button>
              </form>
            </div>

            {/* Results Summary */}
            {currentQuery && (
              <div className="flex items-center justify-between mb-6">
                <p className="text-gray-600">
                  {searchResults.length > 0 ? (
                    `Found ${searchResults.length} product${searchResults.length === 1 ? '' : 's'} for "${currentQuery}"`
                  ) : (
                    `No products found for "${currentQuery}"`
                  )}
                </p>
                <Link
                  to="/home"
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  ← Back to Shopping
                </Link>
              </div>
            )}
          </div>

          {/* Search Results */}
          {searchResults.length > 0 ? (
            <div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {searchResults.map(product => (
                  <ProductCard 
                    key={product.id} 
                    product={product} 
                    showAddToCart={true}
                  />
                ))}
              </div>
            </div>
          ) : currentQuery ? (
            // No results found
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">No products found</h2>
              <p className="text-gray-600 mb-6">
                We couldn't find any products matching "<strong>{currentQuery}</strong>"
              </p>
              <div className="space-y-3">
                <p className="text-gray-600">Try searching for:</p>
                <div className="flex flex-wrap justify-center gap-2">
                  {['Polo', 'Dress', 'Punjabi', 'Jacket', 'Sneakers', 'Handbag'].map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => navigate(`/search?q=${encodeURIComponent(suggestion)}`)}
                      className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition duration-300"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            // No search query
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h2 className="text-2xl font-semibold text-gray-700 mb-4">Start Searching</h2>
              <p className="text-gray-600 mb-6">
                Enter a search term to find products in our store
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchResults;