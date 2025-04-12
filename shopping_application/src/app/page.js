'use client';

import Image from 'next/image';
import { Search, User } from 'lucide-react';

const categories = ['Crewnecks',
  'Hoodies',
  'Shirts',
  'Shoes',
  'Shorts',
  'Sweatpants'];

const trendingProducts = [
  {
    id: 1,
    name: 'Nike Tech Fleece',
    price: '$120',
    rating: 4.8,
    image: '/temp_photos/nike_tech_fleece.jpg',
  },
  {
    id: 2,
    name: 'Scuba Oversized Half-Zip Hoodie',
    price: '$118',
    rating: 4.9,
    image: '/temp_photos/scuba_oversized.jpg',
  },
  {
    id: 3,
    name: 'Ultraboost 1.0 Shoes',
    price: '$180',
    rating: 4.7,
    image: '/temp_photos/ultraboost_1.jpg',
  },
  {
    id: 4,
    name: 'Product 4',
    price: '$69',
    rating: 3.5,
    image: '/temp_photos/ultraboost_1.jpg',
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="w-full border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
            src="/temp_photos/icon.png" // change this if your logo filename is different
            alt="StyleScore Logo"
            width={40}
            height={40}
            className="object-contain"
            />
            <h1 className="text-xl font-bold">StyleScore</h1>
            </div>
          <div className="hidden md:flex gap-6 text-sm text-neutral-700">
            <a href="#" className="hover:text-black">Home</a>
            <a href="#" className="hover:text-black">Categories</a>
            <a href="#" className="hover:text-black">Trending</a>
            <a href="#" className="hover:text-black">About</a>
          </div>
          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 text-neutral-500" />
            <User className="w-5 h-5 text-neutral-500" />
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="text-center my-12 max-w-3xl mx-auto px-4">
        <h2 className="text-4xl font-bold mb-4 leading-snug tracking-tight">
          The Internet’s Best-Rated Clothing — All in One Place.
        </h2>
        <p className="text-gray-600 text-lg mb-6">
          Objective rankings. No ads. Just great clothes.
        </p>
        <div className="relative max-w-xl mx-auto">
          <input
            type="text"
            placeholder="Search for products..."
            className="w-full border rounded-xl py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-neutral-400" />
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <h3 className="text-xl font-semibold mb-4">Categories</h3>
        <div className="flex gap-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              className="flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 text-sm font-medium rounded-xl hover:bg-gray-200 transition"
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="max-w-7xl mx-auto px-4">
        <h3 className="text-xl font-semibold mb-6">Trending Now</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {trendingProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden"
            >
              <div className="w-full h-64 relative">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-contain rounded-t-2xl bg-white"
                />
              </div>
              <div className="p-4">
                <h4 className="text-md font-semibold mb-1">{product.name}</h4>
                <p className="text-sm text-gray-500 mb-1">{product.price}</p>
                <p className="text-yellow-500 text-sm">⭐ {product.rating}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-400 mt-20 py-6">
        © {new Date().getFullYear()} StyleScore. Built On Data And The Aura Of Larry Herman.
      </footer>
    </main>
  );
}
