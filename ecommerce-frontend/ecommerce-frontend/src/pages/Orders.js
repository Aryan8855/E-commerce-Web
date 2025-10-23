import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Orders = ({ getUserOrders, user }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Function to format price in Indian Rupees
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(price);
  };

  useEffect(() => {
    const loadOrders = async () => {
      try {
        let userOrders = [];
        
        console.log('Loading orders for user:', user);
        
        if (user) {
          // For logged-in users, get from Firestore
          console.log('Getting orders from Firestore...');
          userOrders = await getUserOrders(user.uid);
          console.log('Firestore orders:', userOrders);
        } else {
          // For guests, get from localStorage
          console.log('Getting orders from localStorage...');
          userOrders = await getUserOrders();
          console.log('LocalStorage orders:', userOrders);
        }

        // Also check localStorage for recent orders (immediate access)
        const localStorageOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
        console.log('LocalStorage guestOrders:', localStorageOrders);
        
        // Combine both sources and remove duplicates
        const allOrders = [...userOrders, ...localStorageOrders];
        const uniqueOrders = allOrders.filter((order, index, self) => 
          index === self.findIndex(o => o.orderId === order.orderId)
        );
        
        console.log('All unique orders:', uniqueOrders);
        setOrders(uniqueOrders);
        
      } catch (error) {
        console.error('Error loading orders:', error);
        // Fallback to localStorage only
        try {
          const localStorageOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
          console.log('Fallback to localStorage orders:', localStorageOrders);
          setOrders(localStorageOrders);
        } catch (fallbackError) {
          console.error('Fallback error:', fallbackError);
          setOrders([]);
        }
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user, getUserOrders]);

  // Function to create a test order for debugging
  const createTestOrder = () => {
    const testOrder = {
      orderId: 'TEST' + Date.now(),
      items: [
        {
          productId: '1',
          name: 'Test Product',
          price: 999,
          quantity: 2,
          image: '/test-image.jpg'
        }
      ],
      total: 1998,
      status: 'confirmed',
      orderDate: new Date().toISOString(),
      shipping: {
        firstName: 'Test',
        lastName: 'User',
        email: 'test@example.com',
        phone: '1234567890',
        address: 'Test Address',
        city: 'Test City',
        state: 'TS',
        zipCode: '123456'
      }
    };

    const currentOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
    currentOrders.push(testOrder);
    localStorage.setItem('guestOrders', JSON.stringify(currentOrders));
    
    // Reload orders
    setOrders(currentOrders);
    alert('Test order added!');
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
        {/* Debug button - remove in production */}
        <button
          onClick={createTestOrder}
          className="bg-green-600 text-white px-4 py-2 rounded-lg text-sm"
        >
          Add Test Order
        </button>
      </div>
      
      {orders.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow-sm">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
          <p className="text-gray-600 mb-6">When you place orders, they will appear here.</p>
          <div className="space-y-4">
            <Link
              to="/home"
              className="inline-flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
            >
              Start Shopping
            </Link>
            <div className="text-xs text-gray-500 mt-4">
              <p>Debug Info: Check browser console for order data</p>
              <p>Click "Add Test Order" to test the display</p>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.orderId} className="bg-white rounded-lg shadow-md border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900">Order #{order.orderId}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        order.status === 'confirmed' ? 'bg-green-100 text-green-800' :
                        order.status === 'shipped' ? 'bg-blue-100 text-blue-800' :
                        order.status === 'delivered' ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                      }`}>
                        {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
                      </span>
                    </div>
                    <p className="text-gray-600 text-sm">
                      Placed on {new Date(order.orderDate).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })}
                    </p>
                    {order.shipping && (
                      <p className="text-gray-600 text-sm mt-1">
                        Shipping to: {order.shipping.firstName} {order.shipping.lastName}
                      </p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-xl font-bold text-gray-900">{formatPrice(order.total)}</p>
                    <p className="text-sm text-gray-600">{order.items?.length} item(s)</p>
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Order Items</h4>
                <div className="space-y-4">
                  {order.items?.map((item, index) => (
                    <div key={index} className="flex items-center gap-4 py-3 border-b border-gray-100">
                      {/* Fixed Image Container */}
                      <div className="flex-shrink-0">
                        <div className="w-20 h-20 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
                          <img 
                            src={item.image} 
                            alt={item.name}
                            className="w-full h-full object-contain p-1"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              const fallback = document.createElement('div');
                              fallback.className = 'w-full h-full flex items-center justify-center bg-gray-200';
                              fallback.innerHTML = '<span class="text-gray-400 text-xs">No Image</span>';
                              e.target.parentNode.appendChild(fallback);
                            }}
                          />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 text-lg">{item.name}</p>
                        <p className="text-gray-600 text-sm">Quantity: {item.quantity}</p>
                        <p className="text-gray-600 text-sm">Price: {formatPrice(item.price)} each</p>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-900 text-lg">{formatPrice(item.price * item.quantity)}</p>
                      </div>
                    </div>
                  ))}
                </div>
                
                {order.payment && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <p className="text-sm text-gray-600">
                      Payment Method: <span className="font-medium text-gray-900 capitalize">{order.payment.method}</span>
                    </p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Orders;