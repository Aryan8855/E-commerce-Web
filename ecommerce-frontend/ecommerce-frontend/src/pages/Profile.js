import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const Profile = () => {
  // Get user data from localStorage or use default
  const [userData, setUserData] = useState({
    name: "John Doe",
    email: "johndoe@example.com",
    phone: "+1 234 567 8900",
    address: "123 Main Street, City, State 12345",
    profileCompletion: 85
  });

  // Load user data from localStorage when component mounts
  useEffect(() => {
    const savedUserData = localStorage.getItem('userData');
    if (savedUserData) {
      setUserData(JSON.parse(savedUserData));
    }
  }, []);

  const recentOrders = [
    { id: 1, product: "Wireless Headphones", date: "2024-01-20", status: "Delivered", total: 99.99 },
    { id: 2, product: "Summer Dress", date: "2024-01-18", status: "Shipped", total: 49.99 },
    { id: 3, product: "Men's Casual Shirt", date: "2024-01-15", status: "Delivered", total: 29.99 }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Profile Header */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8">
              {/* Profile Picture */}
              <div className="flex-shrink-0">
                <div className="w-32 h-32 bg-blue-500 rounded-full flex items-center justify-center text-white text-4xl font-bold">
                  {userData.name.charAt(0)}
                </div>
              </div>
              
              {/* User Info */}
              <div className="flex-1 text-center md:text-left">
                <h1 className="text-3xl font-bold text-gray-800 mb-2">{userData.name}</h1>
                <p className="text-gray-600 mb-4">{userData.email}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <p className="font-medium">{userData.phone}</p>
                  </div>
                </div>

                {/* Profile Completion */}
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-600">Profile Completion</span>
                    <span className="text-blue-600">{userData.profileCompletion}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-600 h-2 rounded-full" 
                      style={{ width: `${userData.profileCompletion}%` }}
                    ></div>
                  </div>
                </div>

                <Link 
                  to="/edit-profile" 
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 inline-block"
                >
                  Edit Profile
                </Link>
              </div>
            </div>
          </div>

          {/* Address Section */}
          <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-700">{userData.address}</p>
            </div>
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold mb-6">Recent Orders</h2>
            {recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map(order => (
                  <div key={order.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition duration-300">
                    <div className="flex justify-between items-center">
                      <div>
                        <h3 className="font-semibold text-lg">{order.product}</h3>
                        <p className="text-gray-600 text-sm">Ordered on {order.date}</p>
                      </div>
                      <div className="text-right">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          order.status === 'Delivered' ? 'bg-green-100 text-green-800' :
                          order.status === 'Shipped' ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {order.status}
                        </span>
                        <p className="text-lg font-bold mt-1">${order.total}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View Details
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-600 text-center py-8">No orders yet. <Link to="/" className="text-blue-600 hover:underline">Start shopping!</Link></p>
            )}
          </div>

          {/* Account Settings */}
          <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
            <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Link 
                to="/change-password" 
                className="text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-300 block"
              >
                <h3 className="font-semibold text-lg mb-2">Change Password</h3>
                <p className="text-gray-600">Update your account password</p>
              </Link>
              <Link 
                to="/notification-settings" 
                className="text-left p-4 border border-gray-200 rounded-lg hover:bg-gray-50 transition duration-300 block"
              >
                <h3 className="font-semibold text-lg mb-2">Notification Settings</h3>
                <p className="text-gray-600">Manage your notification preferences</p>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;