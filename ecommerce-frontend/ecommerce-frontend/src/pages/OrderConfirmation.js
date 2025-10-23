import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase/config';

const OrderConfirmation = ({ getUserOrders, getUserProfile, user }) => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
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
    const loadOrderAndProfile = async () => {
      try {
        // Load user profile from Firestore
        if (user) {
          const profile = await getUserProfile(user.uid);
          setUserProfile(profile);
        }

        // Try to load order from localStorage first (for immediate access)
        const lastOrderItems = JSON.parse(localStorage.getItem('lastOrderItems') || '[]');
        const lastOrderTotal = JSON.parse(localStorage.getItem('lastOrderTotal') || '0');
        const lastOrderShipping = JSON.parse(localStorage.getItem('lastOrderShipping') || '{}');

        if (lastOrderItems.length > 0) {
          const mockOrder = {
            orderId: orderId,
            total: lastOrderTotal,
            items: lastOrderItems,
            shipping: lastOrderShipping,
            orderDate: new Date().toISOString(),
            status: 'confirmed'
          };
          setOrder(mockOrder);
        } else {
          // Fallback: Create a basic order
          const mockOrder = {
            orderId: orderId,
            total: 0,
            items: [],
            shipping: {},
            orderDate: new Date().toISOString(),
            status: 'confirmed'
          };
          setOrder(mockOrder);
        }
      } catch (error) {
        console.error('Error loading order:', error);
        // Create fallback order
        const fallbackOrder = {
          orderId: orderId,
          total: 0,
          items: [],
          shipping: {},
          orderDate: new Date().toISOString(),
          status: 'confirmed'
        };
        setOrder(fallbackOrder);
      } finally {
        setLoading(false);
      }
    };

    loadOrderAndProfile();
  }, [orderId, getUserOrders, getUserProfile, user]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading order details...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-12">
          <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Order Confirmed!</h1>
          <p className="text-lg text-gray-600 mb-4">
            Thank you for your purchase. Your order has been successfully placed.
          </p>
          <p className="text-sm text-gray-500">
            Order ID: <strong>{order?.orderId}</strong>
          </p>
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-8">
          <div className="px-6 py-4 bg-gray-50 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Order Summary</h2>
          </div>
          
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Order Details</h3>
                <div className="space-y-1 text-sm">
                  <p><span className="text-gray-600">Order ID:</span> <span className="font-medium">{order?.orderId}</span></p>
                  <p><span className="text-gray-600">Order Date:</span> <span className="font-medium">
                    {order?.orderDate ? new Date(order.orderDate).toLocaleDateString('en-IN', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    }) : 'N/A'}
                  </span></p>
                  <p><span className="text-gray-600">Status:</span> 
                    <span className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
                      order?.status === 'confirmed' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {order?.status?.charAt(0).toUpperCase() + order?.status?.slice(1)}
                    </span>
                  </p>
                </div>
              </div>
              
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Customer Information</h3>
                <div className="text-sm text-gray-600 space-y-1">
                  <p><strong>Name:</strong> {userProfile?.name || user?.displayName || 'Guest User'}</p>
                  <p><strong>Email:</strong> {userProfile?.email || user?.email || 'Not provided'}</p>
                  <p><strong>Phone:</strong> {userProfile?.phone || 'Not provided'}</p>
                  <p><strong>Address:</strong> {userProfile?.address || 'Not provided'}</p>
                  <p><strong>City:</strong> {userProfile?.city || 'Not provided'}</p>
                  <p><strong>PIN Code:</strong> {userProfile?.pincode || 'Not provided'}</p>
                </div>
              </div>
            </div>

            {/* Order Items */}
            <div className="border-t border-gray-200 pt-6">
              <h3 className="font-medium text-gray-900 mb-4">Items Ordered</h3>
              <div className="space-y-4">
                {order?.items?.map((item, index) => (
                  <div key={index} className="flex items-center justify-between py-3 border-b border-gray-100">
                    <div className="flex items-center gap-4">
                      {/* Fixed Image Container */}
                      <div className="flex-shrink-0">
                        <div className="w-16 h-16 bg-gray-100 rounded-lg flex items-center justify-center overflow-hidden border border-gray-200">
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
                      <div>
                        <p className="font-medium text-gray-900">{item.name}</p>
                        <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                        <p className="text-sm text-gray-600">{formatPrice(item.price)} each</p>
                      </div>
                    </div>
                    <p className="font-semibold text-gray-900">
                      {formatPrice((item.price * item.quantity))}
                    </p>
                  </div>
                ))}
              </div>
              
              <div className="border-t border-gray-200 mt-6 pt-6">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Amount:</span>
                  <span>{formatPrice(order?.total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/orders"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition duration-200"
          >
            View All Orders
          </Link>
          <Link
            to="/home"
            className="inline-flex items-center justify-center px-6 py-3 border border-gray-300 text-base font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 transition duration-200"
          >
            Continue Shopping
          </Link>
        </div>

        {/* Additional Info */}
        <div className="mt-12 text-center">
          <div className="bg-blue-50 rounded-lg p-6 max-w-2xl mx-auto">
            <h3 className="font-semibold text-blue-900 mb-2">What's Next?</h3>
            <p className="text-blue-800 text-sm">
              You will receive an email confirmation shortly. Your order will be processed and shipped within 2-3 business days. 
              You can track your order status from the "My Orders" page.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderConfirmation;