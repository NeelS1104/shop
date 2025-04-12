'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Image from 'next/image';
import { Search, User } from 'lucide-react';

export default function ProductPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await fetch(`/api/products/${id}`);
        const data = await res.json();
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!product) return <p className="text-center mt-10">Product not found.</p>;

  return (
    <main className="min-h-screen bg-white text-black p-4 md:p-10">
      {/* Header */}
      <nav className="w-full border-b bg-white sticky top-0 z-50 mb-6">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image
              src="/temp_photos/icon.png"
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
            />
            <h1 className="text-xl font-bold">StyleScore</h1>
          </div>
          <div className="flex items-center gap-4">
            <Search className="w-5 h-5 text-neutral-500" />
            <User className="w-5 h-5 text-neutral-500" />
          </div>
        </div>
      </nav>

      {/* Product Image */}
      <div className="bg-white rounded-xl shadow-md max-w-3xl mx-auto p-6">
        <div className="relative w-full h-[400px] mb-6">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-contain rounded-xl bg-gray-100"
          />
        </div>

        {/* Product Info */}
        <h2 className="text-lg font-semibold text-gray-600 mb-1">{product.brand || 'Brand'}</h2>
        <h1 className="text-2xl font-bold mb-2">{product.name}</h1>
        <p className="text-xl font-semibold text-gray-800 mb-2">{product.price}</p>
        <p className="text-yellow-500 text-md mb-4">⭐ {product.score} ({product.reviews} reviews)</p>
        <p className="text-gray-600 mb-6">
          A description of the {product.name.toLowerCase()} highlighting its features and benefits.
        </p>

        {/* Ranking Breakdown */}
        <div className="bg-gray-50 border rounded-xl p-4 mb-6">
          <h3 className="text-md font-semibold mb-3">Why This is Ranked</h3>
          <div className="space-y-3 text-sm text-gray-700">
            <RankingBar label="Best Seller Flag" value={80} />
            <RankingBar label="Review Volume" value={60} />
            <RankingBar label="Avg Rating" value={85} />
            <RankingBar label="Trend" value={50} />
            <RankingBar label="Review NLP" value={70} />
          </div>
        </div>

        {/* Buy Button */}
        <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:opacity-90 transition">
          Buy Now
        </button>
      </div>
    </main>
  );
}

function RankingBar({ label, value }) {
  return (
    <div>
      <div className="flex justify-between mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full h-3 bg-gray-200 rounded-full">
        <div
          className="h-full bg-gray-600 rounded-full"
          style={{ width: `${value}%` }}
        ></div>
      </div>
    </div>
  );
}

