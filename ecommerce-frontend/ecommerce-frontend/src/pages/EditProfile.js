import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { doc, updateDoc, getDoc } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';
import { db } from '../firebase/config';

const EditProfile = ({ onProfileComplete }) => {
  const navigate = useNavigate();
  const auth = getAuth();
  
  // Load user data
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: ""
  });

  const [profilePic, setProfilePic] = useState(null);
  const [profilePicUrl, setProfilePicUrl] = useState("");
  const [saving, setSaving] = useState(false);

  // Convert image to Base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = error => reject(error);
    });
  };

  useEffect(() => {
    const loadUserData = async () => {
      try {
        const currentUser = auth.currentUser;
        if (!currentUser) {
          navigate('/login');
          return;
        }

        const userDoc = await getDoc(doc(db, 'users', currentUser.uid));
        
        if (userDoc.exists()) {
          const firestoreData = userDoc.data();
          setUserData(prevState => ({
            ...prevState,
            ...firestoreData
          }));

          if (firestoreData.photoURL) {
            setProfilePicUrl(firestoreData.photoURL);
          }
        } else {
          const savedUserData = localStorage.getItem('userData') || localStorage.getItem('currentUser');
          if (savedUserData) {
            const parsedData = JSON.parse(savedUserData);
            setUserData(prevState => ({
              ...prevState,
              ...parsedData
            }));
          }
        }
      } catch (error) {
        console.error('Error loading user data:', error);
      }
    };

    loadUserData();
  }, [auth, navigate]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUserData(prevState => ({
      ...prevState,
      [name]: value
    }));
  };

  const handleProfilePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file (JPG, PNG, etc.)');
        return;
      }

      if (file.size > 2 * 1024 * 1024) {
        alert('Please select an image smaller than 2MB');
        return;
      }

      setProfilePic(file);
      
      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setProfilePicUrl(previewUrl);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const currentUser = auth.currentUser;
      if (!currentUser) {
        alert('Please log in to save your profile');
        navigate('/login');
        return;
      }

      const completionPercentage = calculateProfileCompletion(userData);
      
      let photoURL = profilePicUrl;
      
      // Convert profile picture to Base64 if selected
      if (profilePic) {
        try {
          photoURL = await convertToBase64(profilePic);
          console.log('Profile picture converted to Base64');
        } catch (convertError) {
          console.error('Failed to convert profile picture:', convertError);
          alert('Failed to process profile picture. Please try again.');
          setSaving(false);
          return;
        }
      }
      
      const updatedUserData = {
        ...userData,
        profileCompletion: completionPercentage,
        profileCompleted: completionPercentage === 100,
        completedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        uid: currentUser.uid
      };

      // Add photoURL if available (and it's not a blob URL)
      if (photoURL && !photoURL.startsWith('blob:')) {
        updatedUserData.photoURL = photoURL;
      }

      // Save to Firestore
      const userDocRef = doc(db, 'users', currentUser.uid);
      await updateDoc(userDocRef, updatedUserData);
      
      console.log('Profile saved successfully to Firestore:', updatedUserData);

      // Save to localStorage
      localStorage.setItem('userData', JSON.stringify(updatedUserData));
      localStorage.setItem('currentUser', JSON.stringify(updatedUserData));

      if (onProfileComplete) {
        onProfileComplete();
      }
      
      alert('Profile saved successfully!');
      navigate('/home');
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('Error saving profile. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const calculateProfileCompletion = (data) => {
    const totalFields = 6;
    const completedFields = [
      data.name && data.name.trim() !== '',
      data.email && data.email.trim() !== '',
      data.phone && data.phone.trim() !== '',
      data.address && data.address.trim() !== '',
      data.city && data.city.trim() !== '',
      data.pincode && data.pincode.trim() !== ''
    ].filter(Boolean).length;
    
    return Math.round((completedFields / totalFields) * 100);
  };

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? Any unsaved changes will be lost.')) {
      navigate(-1);
    }
  };

  const getProfileInitial = () => {
    return userData.name ? userData.name.charAt(0).toUpperCase() : 'U';
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Complete Your Profile</h1>
            <p className="text-gray-600 mb-6">Please complete your profile information to start shopping.</p>
            
            <form onSubmit={handleSubmit}>
              {/* Profile Picture Section */}
              <div className="mb-8">
                <label className="block text-lg font-semibold text-gray-700 mb-4">
                  Profile Picture
                </label>
                <div className="flex items-center space-x-6">
                  <div className="w-24 h-24 bg-blue-500 rounded-full flex items-center justify-center text-white text-2xl font-bold overflow-hidden">
                    {profilePicUrl ? (
                      <img 
                        src={profilePicUrl} 
                        alt="Profile" 
                        className="w-24 h-24 rounded-full object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    ) : null}
                    <div className={`w-24 h-24 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-bold ${profilePicUrl ? 'hidden' : 'flex'}`}>
                      {getProfileInitial()}
                    </div>
                  </div>
                  <div>
                    <input
                      type="file"
                      id="profilePic"
                      accept="image/*"
                      onChange={handleProfilePicChange}
                      className="hidden"
                      disabled={saving}
                    />
                    <label
                      htmlFor="profilePic"
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {profilePicUrl ? 'Change Photo' : 'Upload Photo'}
                    </label>
                    <p className="text-sm text-gray-500 mt-2">
                      JPG, PNG recommended. Max 2MB. (Stored as Base64)
                    </p>
                  </div>
                </div>
              </div>

              {/* Rest of the form remains the same */}
              <div className="space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Personal Information</h2>
                
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={userData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                    required
                    disabled={saving}
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={userData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email address"
                    required
                    disabled={saving}
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={userData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                    required
                    disabled={saving}
                  />
                </div>
              </div>

              <div className="mt-8 space-y-6">
                <h2 className="text-xl font-semibold text-gray-800 mb-4">Shipping Address</h2>
                
                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-gray-700 mb-2">
                    Complete Address *
                  </label>
                  <textarea
                    id="address"
                    name="address"
                    value={userData.address}
                    onChange={handleInputChange}
                    rows="3"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your complete shipping address"
                    required
                    disabled={saving}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="city" className="block text-sm font-medium text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      id="city"
                      name="city"
                      value={userData.city}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter your city"
                      required
                      disabled={saving}
                    />
                  </div>

                  <div>
                    <label htmlFor="pincode" className="block text-sm font-medium text-gray-700 mb-2">
                      PIN Code *
                    </label>
                    <input
                      type="text"
                      id="pincode"
                      name="pincode"
                      value={userData.pincode}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Enter PIN code"
                      required
                      maxLength="6"
                      disabled={saving}
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-blue-800">Profile Completion</span>
                  <span className="text-sm font-bold text-blue-800">{calculateProfileCompletion(userData)}%</span>
                </div>
                <div className="w-full bg-blue-200 rounded-full h-2">
                  <div 
                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${calculateProfileCompletion(userData)}%` }}
                  ></div>
                </div>
              </div>

              <div className="mt-8 flex space-x-4">
                <button
                  type="button"
                  onClick={handleCancel}
                  disabled={saving}
                  className="flex-1 bg-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:bg-gray-400 transition duration-300 font-semibold disabled:opacity-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving || calculateProfileCompletion(userData) < 100}
                  className="flex-1 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition duration-300 font-semibold disabled:opacity-50"
                >
                  {saving ? 'Saving...' : 'Save Profile'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditProfile;