'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { Product } from './types';
import { fetchProducts } from './API';
import Navbar from './components/Navbar';

interface LikedProduct {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function Page() {
  const [products, setProducts] = useState<Product[]>([]);
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    fetchProducts().then(setProducts);

    // Load liked products
    const saved = localStorage.getItem('likedProducts');
    if (saved) {
      const liked = JSON.parse(saved);
      setLikedIds(new Set(liked.map((p: LikedProduct) => p.id)));
    }

    const handleStorageChange = () => {
      const updated = localStorage.getItem('likedProducts');
      if (updated) {
        const liked = JSON.parse(updated);
        setLikedIds(new Set(liked.map((p: LikedProduct) => p.id)));
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const handleLike = (product: Product) => {
    const liked = JSON.parse(localStorage.getItem('likedProducts') || '[]');
    const exists = liked.find((p: LikedProduct) => p.id === product.id);
    
    let updated;
    if (exists) {
      updated = liked.filter((p: LikedProduct) => p.id !== product.id);
      setLikedIds(prev => {
        const next = new Set(prev);
        next.delete(product.id);
        return next;
      });
    } else {
      updated = [...liked, {
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.images[0]
      }];
      setLikedIds(prev => new Set(prev).add(product.id));
    }
    
    localStorage.setItem('likedProducts', JSON.stringify(updated));
    // Trigger navbar update
    window.dispatchEvent(new Event('likedProductsUpdated'));
  };

  return (
    <>
      <Navbar />
      <div className="p-8 mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold mb-6">Mahsulotlar</h1>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {products.map((product: Product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col"
            >
              {/* Image Container */}
              <div className="relative bg-gray-100 aspect-square overflow-hidden">
                <img
                  src={product.images[0]}
                  alt={product.title}
                  className="w-full h-full object-cover"
                />

                {/* Heart Icon */}
                <button
                  onClick={() => handleLike(product)}
                  className="absolute top-3 right-3 bg-white rounded-full p-2"
                >
                  <svg
                    className={`w-5 h-5 ${
                      likedIds.has(product.id)
                        ? 'text-red-500 fill-red-500'
                        : 'text-gray-400'
                    }`}
                    fill={likedIds.has(product.id) ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-grow p-3">
                {/* Price Section */}
                <div className="mb-2">
                  <div className="text-lg font-bold text-gray-900 mb-1">
                    {product.price} $
                  </div>
                </div>

                {/* Product Title */}
                <h3 className="text-sm font-semibold text-gray-900 mb-2 line-clamp-2">
                  {product.title}
                </h3>

                {/* Product Description */}
                <p className="text-xs text-gray-600 mb-3 line-clamp-2 flex-grow">
                  {product.description}
                </p>

                {/* Button */}
                <button className="w-full bg-purple-600 text-white font-bold py-2 px-3 rounded text-sm flex items-center justify-center gap-2">
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
                    />
                  </svg>
                  Savatga
                </button>
              </div>
            </div>
          ))}
        </div>

        {products.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-xl">Mahsulotlar yuklanmoqda...</p>
          </div>
        )}
      </div>
    </>
  );
}