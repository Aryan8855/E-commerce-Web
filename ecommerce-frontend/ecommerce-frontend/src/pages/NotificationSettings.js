import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const NotificationSettings = () => {
  // Load notification settings from localStorage or use defaults
  const [notificationSettings, setNotificationSettings] = useState({
    emailNotifications: true,
    smsNotifications: false,
    pushNotifications: true,
    orderUpdates: true,
    promotionalEmails: false,
    priceAlerts: true,
    stockNotifications: true
  });

  // Load saved settings when component mounts
  useEffect(() => {
    const savedSettings = localStorage.getItem('notificationSettings');
    if (savedSettings) {
      setNotificationSettings(JSON.parse(savedSettings));
    }
  }, []);

  const handleToggle = (setting) => {
    const updatedSettings = {
      ...notificationSettings,
      [setting]: !notificationSettings[setting]
    };
    
    setNotificationSettings(updatedSettings);
    // Save to localStorage
    localStorage.setItem('notificationSettings', JSON.stringify(updatedSettings));
  };

  const handleSaveAll = () => {
    localStorage.setItem('notificationSettings', JSON.stringify(notificationSettings));
    alert('Notification settings saved successfully!');
  };

  const handleEnableAll = () => {
    const allEnabled = Object.keys(notificationSettings).reduce((acc, key) => {
      acc[key] = true;
      return acc;
    }, {});
    
    setNotificationSettings(allEnabled);
    localStorage.setItem('notificationSettings', JSON.stringify(allEnabled));
  };

  const handleDisableAll = () => {
    const allDisabled = Object.keys(notificationSettings).reduce((acc, key) => {
      acc[key] = false;
      return acc;
    }, {});
    
    setNotificationSettings(allDisabled);
    localStorage.setItem('notificationSettings', JSON.stringify(allDisabled));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          {/* Back Button */}
          <Link 
            to="/profile" 
            className="inline-flex items-center text-blue-600 hover:text-blue-800 mb-6"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Profile
          </Link>

          {/* Notification Settings */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Notification Settings</h1>
            <p className="text-gray-600 mb-8">Manage how you receive notifications from us</p>

            {/* Bulk Actions */}
            <div className="flex space-x-4 mb-8">
              <button
                onClick={handleEnableAll}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition duration-300"
              >
                Enable All
              </button>
              <button
                onClick={handleDisableAll}
                className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition duration-300"
              >
                Disable All
              </button>
              <button
                onClick={handleSaveAll}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300"
              >
                Save Settings
              </button>
            </div>

            {/* Notification Options */}
            <div className="space-y-6">
              {/* Email Notifications */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">Email Notifications</h3>
                  <p className="text-gray-600">Receive updates via email</p>
                </div>
                <button
                  onClick={() => handleToggle('emailNotifications')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.emailNotifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.emailNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* SMS Notifications */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">SMS Notifications</h3>
                  <p className="text-gray-600">Receive text message alerts</p>
                </div>
                <button
                  onClick={() => handleToggle('smsNotifications')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.smsNotifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.smsNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Push Notifications */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">Push Notifications</h3>
                  <p className="text-gray-600">Receive browser/app notifications</p>
                </div>
                <button
                  onClick={() => handleToggle('pushNotifications')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.pushNotifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.pushNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Order Updates */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">Order Updates</h3>
                  <p className="text-gray-600">Get notified about order status</p>
                </div>
                <button
                  onClick={() => handleToggle('orderUpdates')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.orderUpdates ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.orderUpdates ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Promotional Emails */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">Promotional Emails</h3>
                  <p className="text-gray-600">Receive offers and discounts</p>
                </div>
                <button
                  onClick={() => handleToggle('promotionalEmails')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.promotionalEmails ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.promotionalEmails ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Price Alerts */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">Price Alerts</h3>
                  <p className="text-gray-600">Get notified when prices drop</p>
                </div>
                <button
                  onClick={() => handleToggle('priceAlerts')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.priceAlerts ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.priceAlerts ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Stock Notifications */}
              <div className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div>
                  <h3 className="font-semibold text-lg">Stock Notifications</h3>
                  <p className="text-gray-600">Get notified when items are back in stock</p>
                </div>
                <button
                  onClick={() => handleToggle('stockNotifications')}
                  className={`w-12 h-6 flex items-center rounded-full p-1 transition duration-300 ${
                    notificationSettings.stockNotifications ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition duration-300 ${
                      notificationSettings.stockNotifications ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Current Status */}
            <div className="mt-8 p-4 bg-gray-50 rounded-lg">
              <h3 className="font-semibold text-lg mb-2">Current Status</h3>
              <p className="text-gray-600">
                {Object.values(notificationSettings).filter(Boolean).length} of{' '}
                {Object.keys(notificationSettings).length} notifications are enabled
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NotificationSettings;