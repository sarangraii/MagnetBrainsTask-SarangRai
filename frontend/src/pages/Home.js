// import React from 'react';
// import ProductCard from '../components/ProductCard';

// // Mock product data
// const mockProducts = [
//   {
//     id: 1,
//     name: "Wireless Headphones",
//     description: "High-quality wireless headphones with noise cancellation",
//     price: 99.99,
//     image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop"
//   },
//   {
//     id: 2,
//     name: "Smart Watch",
//     description: "Feature-rich smartwatch with fitness tracking",
//     price: 199.99,
//     image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop"
//   },
//   {
//     id: 3,
//     name: "Laptop Stand",
//     description: "Ergonomic laptop stand for better posture",
//     price: 49.99,
//     image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop"
//   },
//   {
//     id: 4,
//     name: "Bluetooth Speaker",
//     description: "Portable bluetooth speaker with excellent sound quality",
//     price: 79.99,
//     image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop"
//   },
//   {
//     id: 5,
//     name: "Phone Case",
//     description: "Durable phone case with premium protection",
//     price: 24.99,
//     image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=200&fit=crop"
//   },
//   {
//     id: 6,
//     name: "Wireless Charger",
//     description: "Fast wireless charging pad for all compatible devices",
//     price: 34.99,
//     image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop"
//   }
// ];

// /**
//  * Home page component displaying the product catalog
//  */
// const Home = () => {
//   return (
//     <div className="container">
//       <div style={{ textAlign: 'center', padding: '2rem 0' }}>
//         <h1>Welcome to E-Store</h1>
//         <p>Discover amazing products at great prices</p>
//       </div>
      
//       <div className="products-grid">
//         {mockProducts.map(product => (
//           <ProductCard key={product.id} product={product} />
//         ))}
//       </div>
//     </div>
//   );
// };

// export default Home;

import React from 'react';
import ProductCard from '../components/ProductCard';

// Mock product data - expanded catalog
const mockProducts = [
  {
    id: 1,
    name: "Wireless Headphones",
    description: "High-quality wireless headphones with noise cancellation",
    price: 99.99,
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop"
  },
  {
    id: 2,
    name: "Smart Watch",
    description: "Feature-rich smartwatch with fitness tracking",
    price: 199.99,
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=200&fit=crop"
  },
  {
    id: 3,
    name: "Laptop Stand",
    description: "Ergonomic laptop stand for better posture",
    price: 49.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop"
  },
  {
    id: 4,
    name: "Bluetooth Speaker",
    description: "Portable bluetooth speaker with excellent sound quality",
    price: 79.99,
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300&h=200&fit=crop"
  },
  {
    id: 5,
    name: "Phone Case",
    description: "Durable phone case with premium protection",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1556656793-08538906a9f8?w=300&h=200&fit=crop"
  },
  {
    id: 6,
    name: "Wireless Charger",
    description: "Fast wireless charging pad for all compatible devices",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=300&h=200&fit=crop"
  },
  {
    id: 7,
    name: "Gaming Mouse",
    description: "High-precision gaming mouse with RGB lighting",
    price: 59.99,
    image: "https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300&h=200&fit=crop"
  },
  {
    id: 8,
    name: "Mechanical Keyboard",
    description: "Premium mechanical keyboard with tactile switches",
    price: 129.99,
    image: "https://images.unsplash.com/photo-1541140532154-b024d705b90a?w=300&h=200&fit=crop"
  },
  {
    id: 9,
    name: "Webcam HD",
    description: "1080p HD webcam perfect for video calls and streaming",
    price: 89.99,
    image: "https://images.unsplash.com/photo-1587825140708-dfaf72ae4b04?w=300&h=200&fit=crop"
  },
  {
    id: 10,
    name: "USB-C Hub",
    description: "Multi-port USB-C hub with HDMI and charging support",
    price: 44.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop"
  },
  {
    id: 11,
    name: "Portable Monitor",
    description: "15.6-inch portable monitor for enhanced productivity",
    price: 189.99,
    image: "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=300&h=200&fit=crop"
  },
  {
    id: 12,
    name: "Fitness Tracker",
    description: "Advanced fitness tracker with heart rate monitoring",
    price: 69.99,
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=300&h=200&fit=crop"
  },
  {
    id: 13,
    name: "Wireless Earbuds",
    description: "True wireless earbuds with active noise cancellation",
    price: 149.99,
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=300&h=200&fit=crop"
  },
  {
    id: 14,
    name: "Smart Light Bulbs",
    description: "WiFi-enabled smart LED bulbs with color changing",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=300&h=200&fit=crop"
  },
  {
    id: 15,
    name: "Power Bank",
    description: "20,000mAh portable power bank with fast charging",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1609592806055-5e3eae5eaeeb?w=300&h=200&fit=crop"
  },
  {
    id: 16,
    name: "Tablet Stand",
    description: "Adjustable tablet stand for hands-free viewing",
    price: 19.99,
    image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300&h=200&fit=crop"
  },
  {
    id: 17,
    name: "Wireless Mouse",
    description: "Ergonomic wireless mouse with long battery life",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1563297007-0686b7003af7?w=300&h=200&fit=crop"
  },
  {
    id: 18,
    name: "Car Phone Mount",
    description: "Magnetic car phone mount with 360-degree rotation",
    price: 16.99,
    image: "https://images.unsplash.com/photo-1581088464629-4ebc1f71fdf6?w=300&h=200&fit=crop"
  },
  {
    id: 19,
    name: "Screen Protector",
    description: "Tempered glass screen protector with anti-glare coating",
    price: 12.99,
    image: "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=300&h=200&fit=crop"
  },
  {
    id: 20,
    name: "Cable Organizer",
    description: "Desktop cable management system for a cleaner workspace",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop"
  },
  {
    id: 21,
    name: "Laptop Sleeve",
    description: "Waterproof laptop sleeve with extra storage compartments",
    price: 27.99,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300&h=200&fit=crop"
  },
  {
    id: 22,
    name: "Ring Light",
    description: "LED ring light with adjustable brightness for photography",
    price: 54.99,
    image: "https://images.unsplash.com/photo-1606983340126-99ab4feaa64a?w=300&h=200&fit=crop"
  },
  {
    id: 23,
    name: "Smartphone Gimbal",
    description: "3-axis smartphone gimbal stabilizer for smooth videos",
    price: 119.99,
    image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=300&h=200&fit=crop"
  },
  {
    id: 24,
    name: "Air Purifier",
    description: "HEPA air purifier with smart controls and app connectivity",
    price: 179.99,
    image: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=300&h=200&fit=crop"
  }
];

/**
 * Home page component displaying the product catalog
 */
const Home = () => {
  return (
    <div className="container">
      <div style={{ textAlign: 'center', padding: '2rem 0' }}>
        <h1>Welcome to E-Store</h1>
        <p>Discover amazing products at great prices</p>
      </div>
      
      <div className="products-grid">
        {mockProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default Home;