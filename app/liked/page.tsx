'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Product } from './types';

export default function LikedPage() {
  const [likedProducts, setLikedProducts] = useState<Product[]>([]);

  useEffect(() => {
    const loadProducts = () => {
      const saved = localStorage.getItem('likedProducts');
      setLikedProducts(saved ? JSON.parse(saved) : []);
    };

    loadProducts();
    const interval = setInterval(loadProducts, 500);
    return () => clearInterval(interval);
  }, []);

  const handleRemove = (id: number) => {
    const updated = likedProducts.filter(p => p.id !== id);
    setLikedProducts(updated);
    localStorage.setItem('likedProducts', JSON.stringify(updated));
  };

  return (
    <>
      <Navbar />
      <div className="p-8 mx-auto max-w-7xl">
        <h1 className="text-3xl font-bold mb-6">Yoqtirilgan Mahsulotlar</h1>

        {likedProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-xl mb-4">
              Hali hech qanday mahsulot yoqtirilmagan
            </p>
            <Link href="/" className="inline-block bg-[#b2c140] text-white px-6 py-3 rounded-lg">
              Mahsulotlarni ko'rish
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            {likedProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col">
                <div className="relative bg-gray-100 aspect-square overflow-hidden">
                  <img src={product.image || product.images?.[0]} alt={product.title} className="w-full h-full object-cover" />
                  <button onClick={() => handleRemove(product.id)} className="absolute top-3 right-3 bg-white rounded-full p-2">
                    <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>

                <div className="flex flex-col flex-grow p-3">
                  <div className="text-lg font-bold text-gray-900 mb-2">
                    {product.price} $
                  </div>

                  <h3 className="text-sm font-semibold text-gray-900 mb-3 line-clamp-2 flex-grow">
                    {product.title}
                  </h3>

                  <button className="w-full bg-purple-600 text-white font-bold py-2 px-3 rounded text-sm flex items-center justify-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                    </svg>
                    Savatga
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}