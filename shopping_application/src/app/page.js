'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Search, User } from 'lucide-react';
import { useRouter } from 'next/navigation'; // ✅ NEW

const categories = ['Crewnecks', 'Hoodies', 'Shirts', 'Shoes', 'Shorts', 'Sweatpants'];

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const limit = 8;
  const router = useRouter(); // ✅ NEW

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const categoryParam = selectedCategory ? `&category=${encodeURIComponent(selectedCategory)}` : '';
      const searchParam = searchQuery ? `&q=${encodeURIComponent(searchQuery)}` : '';
      const res = await fetch(`/api/products?page=${currentPage}&limit=${limit}${categoryParam}${searchParam}`);
      const data = await res.json();
      setProducts(data.results);
      setTotalPages(Math.ceil(data.total / limit));
    } catch (err) {
      console.error('Failed to load products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentPage, selectedCategory]);

  const handleSearch = () => {
    setCurrentPage(1);
    fetchProducts();
  };

  const handlePrevPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  return (
    <main className="min-h-screen bg-white text-black">
      {/* Navigation */}
      <nav className="w-full border-b bg-white sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/temp_photos/icon.png"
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
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full border rounded-xl py-3 px-4 pr-12 focus:outline-none focus:ring-2 focus:ring-black"
          />
          <button
            onClick={handleSearch}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-black"
          >
            <Search className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 mb-12">
        <h3 className="text-xl font-semibold mb-4">Categories</h3>
        <div className="flex gap-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setSelectedCategory(cat);
                setCurrentPage(1);
              }}
              className={`flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-xl transition ${
                selectedCategory === cat
                  ? 'bg-black text-white'
                  : 'bg-gray-100 text-black hover:bg-gray-200'
              }`}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Trending Now */}
      <section className="max-w-7xl mx-auto px-4">
        <h3 className="text-xl font-semibold mb-6">Trending Now</h3>
        {loading ? (
          <p className="text-sm text-gray-400">Loading products...</p>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => router.push(`/products/${product.id}`)} // ✅ NEW CLICK HANDLER
                  className="cursor-pointer bg-white rounded-2xl shadow-sm hover:shadow-md transition overflow-hidden"
                >
                  <div className="w-full h-64 relative">
                    <Image
                      src={product.imageUrl}
                      alt={product.name}
                      fill
                      className="object-contain rounded-t-2xl bg-white"
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-md font-semibold mb-1">{product.name}</h4>
                    <p className="text-sm text-gray-500 mb-1">{product.price}</p>
                    <p className="text-yellow-500 text-sm">⭐ {product.score}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Pagination Controls */}
            <div className="flex justify-center gap-4">
              <button
                onClick={handlePrevPage}
                disabled={currentPage === 1}
                className="px-4 py-2 text-sm font-medium bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
              >
                Previous
              </button>
              <button
                onClick={handleNextPage}
                disabled={currentPage === totalPages}
                className="px-4 py-2 text-sm font-medium bg-gray-100 rounded hover:bg-gray-200 disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </>
        )}
      </section>

      {/* Footer */}
      <footer className="text-center text-sm text-gray-400 mt-20 py-6">
        © {new Date().getFullYear()} StyleScore. Built On Data And The Aura Of Larry Herman.
      </footer>
    </main>
  );
}
