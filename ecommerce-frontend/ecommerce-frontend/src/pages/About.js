// src/pages/About.js
import React from 'react';

const About = () => {
  const stats = [
    { number: "10.5k", label: "Sellers active our site" },
    { number: "33k", label: "Monthly Product Sales" },
    { number: "45.5k", label: "Customer active in our site" },
    { number: "25k", label: "Annual gross sale in our site" }
  ];

  const team = [
    { name: "Tom Cruise", role: "Founder & Chairman", image: "/man.png" },
    { name: "Emma Watson", role: "Managing Director", image: "/woman.png" },
    { name: "Will Smith", role: "Product Designer", image: "/man.png" }
  ];

  const features = [
    {
      icon: "🚚",
      title: "FREE AND FAST DELIVERY",
      description: "Free delivery for all orders over ₹999"
    },
    {
      icon: "💬",
      title: "24/7 CUSTOMER SERVICE",
      description: "Friendly 24/7 customer support"
    },
    {
      icon: "💰",
      title: "MONEY BACK GUARANTEE",
      description: "We return money within 30 days"
    }
  ];

  const services = [
    {
      icon: "/man.png",
      title: "Men's Fashion",
      description: "Trendy and comfortable clothing for men - Polo shirts, Traditional wear, Jackets and more"
    },
    {
      icon: "/woman.png", 
      title: "Women's Fashion",
      description: "Elegant and stylish outfits for women - Dresses, Sarees, Jewelry and accessories"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-center mb-8">Your Story</h1>
          <div className="max-w-4xl mx-auto text-lg text-gray-600 leading-relaxed space-y-4">
            <p>
              Launched in 2018, Exclusive is South Asia's premier online shopping 
              masterpiece with an active presence in India. Supported by wide 
              range of tailored marketing, data and service solutions, Exclusive has 
              10,500 sellers and 300 brands and serves 3 million customers across the region.
            </p>
            <p>
              Exclusive has more than 1 Million products to offer, growing at a very fast rate. 
              Exclusive offers a diverse assortment in categories ranging from fashion, 
              electronics, groceries to lifestyle products.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl font-bold text-gray-800 mb-2">{stat.number}</div>
                <div className="text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {team.map((member, index) => (
              <div key={index} className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center overflow-hidden shadow-lg">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-full items-center justify-center bg-gray-200 text-white font-bold text-lg">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
                <p className="text-gray-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section - Only Men & Women Fashion */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Our Fashion Categories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {services.map((service, index) => (
              <div key={index} className="text-center p-8 bg-gray-50 rounded-lg shadow-sm hover:shadow-md transition duration-300">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center overflow-hidden">
                  <img 
                    src={service.icon} 
                    alt={service.title}
                    className="w-16 h-16 object-contain"
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  <div className="hidden w-full h-full items-center justify-center bg-gray-200 text-white font-bold">
                    {service.title.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
                <h3 className="text-2xl font-semibold mb-3">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-sm">
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide high-quality fashion products with exceptional customer service, 
                making online shopping accessible and enjoyable for everyone in India. 
                We strive to offer the latest fashion trends for men and women at competitive prices.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-blue-600 rounded-full mx-auto mb-6 flex items-center justify-center">
                <span className="text-white text-2xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become India's most trusted fashion e-commerce platform, 
                revolutionizing the way people shop for clothing by offering seamless experiences, 
                diverse fashion ranges, and innovative solutions that enhance personal style.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;