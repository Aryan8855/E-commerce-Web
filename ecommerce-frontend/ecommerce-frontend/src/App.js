import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth, db } from './firebase/config';
import { doc, getDoc, setDoc, collection, addDoc, query, where, getDocs, orderBy } from 'firebase/firestore';
import Header from './components/Header';
import Home from './pages/Home';
import SignUp from './pages/SignUp';
import Login from './pages/Login';
import ForgotPassword from './pages/ForgotPassword';
import EditProfile from './pages/EditProfile';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import SearchResults from './pages/search';
import WomenProducts from './pages/WomenProducts';
import MenProducts from './pages/MenProducts';
import Orders from './pages/Orders';
import OrderConfirmation from './pages/OrderConfirmation';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cartItemsCount, setCartItemsCount] = useState(0);
  const [userCart, setUserCart] = useState([]);

  // Update cart count from Firestore or localStorage
  const updateCartCount = async (userId) => {
    try {
      let totalItems = 0;
      let cartItems = [];

      if (userId) {
        // Get cart from Firestore for authenticated users
        const cartRef = doc(db, 'carts', userId);
        const cartDoc = await getDoc(cartRef);
        
        if (cartDoc.exists()) {
          cartItems = cartDoc.data().items || [];
          totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
        }
      } else {
        // Get cart from localStorage for guests
        cartItems = JSON.parse(localStorage.getItem('cart')) || [];
        totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);
      }

      setCartItemsCount(totalItems);
      setUserCart(cartItems);
      
      // Dispatch event for header to update
      window.dispatchEvent(new CustomEvent('cartCountUpdated', { 
        detail: { count: totalItems } 
      }));

    } catch (error) {
      console.error('Error updating cart count:', error);
      setCartItemsCount(0);
      setUserCart([]);
    }
  };

  // Create order in Firestore
  const createOrder = async (orderData) => {
    try {
      let orderId = 'ORD' + Date.now();
      
      console.log('Creating order with data:', orderData);
      
      // Save order data to localStorage for immediate access
      localStorage.setItem('lastOrderTotal', JSON.stringify(orderData.total));
      localStorage.setItem('lastOrderItems', JSON.stringify(orderData.items));
      localStorage.setItem('lastOrderShipping', JSON.stringify(orderData.shipping));
      
      if (user) {
        // For authenticated users - save to Firestore
        const ordersRef = collection(db, 'orders');
        
        const orderDoc = {
          ...orderData,
          orderId: orderId,
          userId: user.uid,
          status: 'confirmed',
          orderDate: new Date().toISOString(),
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        };

        await addDoc(ordersRef, orderDoc);
        console.log('Order saved to Firestore:', orderId);
        
        // Clear user's cart after successful order
        const cartRef = doc(db, 'carts', user.uid);
        await setDoc(cartRef, {
          userId: user.uid,
          items: [],
          updatedAt: new Date().toISOString()
        }, { merge: true });

      } else {
        // For guests - save to localStorage
        const orders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
        const guestOrder = {
          ...orderData,
          orderId: orderId,
          status: 'confirmed',
          orderDate: new Date().toISOString()
        };
        orders.push(guestOrder);
        localStorage.setItem('guestOrders', JSON.stringify(orders));
        console.log('Order saved to localStorage:', orderId, 'Total orders:', orders.length);
        
        // Clear guest cart
        localStorage.removeItem('cart');
      }

      // Update cart count
      await updateCartCount(user?.uid);
      
      return orderId;
    } catch (error) {
      console.error('Error creating order:', error);
      throw new Error('Failed to create order');
    }
  };

  // Get user orders - FIXED VERSION
  const getUserOrders = async (userId) => {
    try {
      console.log('Getting orders for user:', userId);
      
      if (userId) {
        // For authenticated users - get from Firestore
        const ordersRef = collection(db, 'orders');
        const q = query(ordersRef, where('userId', '==', userId), orderBy('orderDate', 'desc'));
        const querySnapshot = await getDocs(q);
        
        const orders = [];
        querySnapshot.forEach((doc) => {
          orders.push(doc.data());
        });
        
        console.log('Firestore orders found:', orders.length);
        return orders;
      } else {
        // For guests - get from localStorage
        const guestOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
        console.log('LocalStorage guestOrders found:', guestOrders.length);
        return guestOrders;
      }
    } catch (error) {
      console.error('Error getting orders:', error);
      // Fallback to localStorage
      const guestOrders = JSON.parse(localStorage.getItem('guestOrders') || '[]');
      console.log('Fallback to localStorage orders:', guestOrders.length);
      return guestOrders;
    }
  };

  // Get user profile data
  const getUserProfile = async (userId) => {
    try {
      if (userId) {
        const userRef = doc(db, 'users', userId);
        const userDoc = await getDoc(userRef);
        
        if (userDoc.exists()) {
          return userDoc.data();
        }
      }
      return null;
    } catch (error) {
      console.error('Error getting user profile:', error);
      return null;
    }
  };

  // Listen for cart updates
  useEffect(() => {
    const handleCartUpdate = () => {
      updateCartCount(user?.uid);
    };

    // Initial cart count
    updateCartCount(user?.uid);

    // Listen for cart updates
    window.addEventListener('cartUpdated', handleCartUpdate);
    
    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
    };
  }, [user]);

  // Auth state listener
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        // User is signed in
        try {
          // Get user data from Firestore
          const userRef = doc(db, 'users', firebaseUser.uid);
          const userDoc = await getDoc(userRef);
          
          let userData = {};
          if (userDoc.exists()) {
            userData = userDoc.data();
          }

          // Merge Firebase user with Firestore user data
          const mergedUser = {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName || userData.name || userData.displayName,
            photoURL: firebaseUser.photoURL || userData.photoURL,
            ...userData
          };
          
          setUser(mergedUser);
          
          // Update cart for authenticated user
          await updateCartCount(firebaseUser.uid);
          
        } catch (error) {
          console.error('Error loading user data:', error);
          // Fallback to basic Firebase user data
          setUser({
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName,
            photoURL: firebaseUser.photoURL
          });
        }
      } else {
        // User is signed out
        setUser(null);
        updateCartCount(null);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    updateCartCount(userData.uid);
  };

  const handleNewUserSignup = (userData) => {
    setUser(userData);
    updateCartCount(userData.uid);
  };

  const handleProfileComplete = () => {
    // Update user state after profile completion
    if (user) {
      updateCartCount(user.uid);
      // Reload user data to get updated profile
      const reloadUserData = async () => {
        try {
          const userRef = doc(db, 'users', user.uid);
          const userDoc = await getDoc(userRef);
          if (userDoc.exists()) {
            const userData = userDoc.data();
            setUser(prev => ({
              ...prev,
              ...userData,
              displayName: userData.name || userData.displayName
            }));
          }
        } catch (error) {
          console.error('Error reloading user data:', error);
        }
      };
      reloadUserData();
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      setUserCart([]);
      setCartItemsCount(0);
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Cart management functions
  const addToCart = async (product) => {
    try {
      if (user) {
        // Add to Firestore cart for authenticated users
        const cartRef = doc(db, 'carts', user.uid);
        const cartDoc = await getDoc(cartRef);
        
        let cartItems = [];
        if (cartDoc.exists()) {
          cartItems = cartDoc.data().items || [];
        }

        const existingItemIndex = cartItems.findIndex(item => 
          item.productId === product.productId
        );

        if (existingItemIndex > -1) {
          // Update quantity if item exists
          cartItems[existingItemIndex].quantity += product.quantity || 1;
        } else {
          // Add new item to cart
          cartItems.push({
            productId: product.productId,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: product.quantity || 1
          });
        }

        // Update Firestore
        await setDoc(cartRef, {
          userId: user.uid,
          items: cartItems,
          updatedAt: new Date().toISOString()
        }, { merge: true });

        setUserCart(cartItems);
        setCartItemsCount(cartItems.reduce((total, item) => total + item.quantity, 0));
      } else {
        // Add to localStorage for guests
        const guestCart = JSON.parse(localStorage.getItem('cart')) || [];
        const existingItemIndex = guestCart.findIndex(item => 
          item.productId === product.productId || item.id === product.productId
        );

        if (existingItemIndex > -1) {
          // Update quantity if item exists
          guestCart[existingItemIndex].quantity += product.quantity || 1;
        } else {
          // Add new item to cart
          guestCart.push({
            productId: product.productId,
            id: product.productId, // Add both for compatibility
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: product.quantity || 1
          });
        }

        localStorage.setItem('cart', JSON.stringify(guestCart));
        setUserCart(guestCart);
        setCartItemsCount(guestCart.reduce((total, item) => total + item.quantity, 0));
      }

      // Trigger cart update event
      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  const removeFromCart = async (productId) => {
    try {
      if (user) {
        // Remove from Firestore cart
        const cartRef = doc(db, 'carts', user.uid);
        const cartDoc = await getDoc(cartRef);
        
        if (cartDoc.exists()) {
          let cartItems = cartDoc.data().items || [];
          cartItems = cartItems.filter(item => item.productId !== productId);
          
          await setDoc(cartRef, {
            userId: user.uid,
            items: cartItems,
            updatedAt: new Date().toISOString()
          }, { merge: true });

          setUserCart(cartItems);
          setCartItemsCount(cartItems.reduce((total, item) => total + item.quantity, 0));
        }
      } else {
        // Remove from localStorage for guests
        let guestCart = JSON.parse(localStorage.getItem('cart')) || [];
        guestCart = guestCart.filter(item => item.productId !== productId && item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(guestCart));
        setUserCart(guestCart);
        setCartItemsCount(guestCart.reduce((total, item) => total + item.quantity, 0));
      }

      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Error removing from cart:', error);
    }
  };

  const clearCart = async () => {
    try {
      if (user) {
        // Clear Firestore cart
        const cartRef = doc(db, 'carts', user.uid);
        await setDoc(cartRef, {
          userId: user.uid,
          items: [],
          updatedAt: new Date().toISOString()
        }, { merge: true });
      } else {
        // Clear localStorage cart
        localStorage.removeItem('cart');
      }

      setUserCart([]);
      setCartItemsCount(0);
      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Error clearing cart:', error);
    }
  };

  // Update cart quantity
  const updateCartQuantity = async (productId, quantity) => {
    try {
      if (quantity <= 0) {
        await removeFromCart(productId);
        return;
      }

      if (user) {
        // Update Firestore cart
        const cartRef = doc(db, 'carts', user.uid);
        const cartDoc = await getDoc(cartRef);
        
        if (cartDoc.exists()) {
          let cartItems = cartDoc.data().items || [];
          const itemIndex = cartItems.findIndex(item => item.productId === productId);
          
          if (itemIndex > -1) {
            cartItems[itemIndex].quantity = quantity;
            
            await setDoc(cartRef, {
              userId: user.uid,
              items: cartItems,
              updatedAt: new Date().toISOString()
            }, { merge: true });

            setUserCart(cartItems);
            setCartItemsCount(cartItems.reduce((total, item) => total + item.quantity, 0));
          }
        }
      } else {
        // Update localStorage cart
        let guestCart = JSON.parse(localStorage.getItem('cart')) || [];
        const itemIndex = guestCart.findIndex(item => 
          item.productId === productId || item.id === productId
        );
        
        if (itemIndex > -1) {
          guestCart[itemIndex].quantity = quantity;
          localStorage.setItem('cart', JSON.stringify(guestCart));
          setUserCart(guestCart);
          setCartItemsCount(guestCart.reduce((total, item) => total + item.quantity, 0));
        }
      }

      window.dispatchEvent(new Event('cartUpdated'));
      
    } catch (error) {
      console.error('Error updating cart quantity:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="App">
        <Header 
          user={user} 
          onLogout={handleLogout} 
          cartItemsCount={cartItemsCount} 
        />
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route 
            path="/home" 
            element={<Home onAddToCart={addToCart} />} 
          />
          <Route 
            path="/signup" 
            element={!user ? <SignUp onNewUserSignup={handleNewUserSignup} /> : <Navigate to="/home" replace />} 
          />
          <Route 
            path="/login" 
            element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/home" replace />} 
          />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route 
            path="/edit-profile" 
            element={user ? <EditProfile onProfileComplete={handleProfileComplete} /> : <Navigate to="/login" replace />} 
          />
          <Route 
            path="/product/:id" 
            element={<ProductDetail onAddToCart={addToCart} />} 
          />
          <Route 
            path="/cart" 
            element={
              <Cart 
                cartItems={userCart}
                onUpdateCart={() => updateCartCount(user?.uid)}
                onRemoveFromCart={removeFromCart}
                onUpdateQuantity={updateCartQuantity}
                onClearCart={clearCart}
                user={user}
              />
            } 
          />
          <Route 
            path="/checkout" 
            element={
              <Checkout 
                cartItems={userCart}
                onCreateOrder={createOrder}
                onClearCart={clearCart}
                user={user}
                onCartUpdate={() => updateCartCount(user?.uid)}
              />
            } 
          />
          <Route 
            path="/order-confirmation/:orderId" 
            element={
              <OrderConfirmation 
                getUserOrders={getUserOrders} 
                getUserProfile={getUserProfile}
                user={user} 
              />
            } 
          />
          <Route 
            path="/orders" 
            element={
              <Orders 
                getUserOrders={getUserOrders} 
                user={user} 
              />
            } 
          />
          <Route 
            path="/search" 
            element={<SearchResults onAddToCart={addToCart} />} 
          />
          <Route 
            path="/women-products" 
            element={<WomenProducts onAddToCart={addToCart} />} 
          />
          <Route 
            path="/men-products" 
            element={<MenProducts onAddToCart={addToCart} />} 
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;