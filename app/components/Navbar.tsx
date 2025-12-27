'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function Navbar() {
  const [likedCount, setLikedCount] = useState(0);

  useEffect(() => {
    const updateCount = () => {
      const saved = localStorage.getItem('likedProducts');
      setLikedCount(saved ? JSON.parse(saved).length : 0);
    };

    updateCount();
    
    const interval = setInterval(updateCount, 400);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <nav className="bg-white shadow-md p-4 mb-8 sticky top-0 z-10">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold text-[#b2c140]">
          SHOP
        </Link>

        <div className="flex items-center gap-6">

          <Link 
            href="/liked" 
            className="text-gray-700 font-medium text-lg"
          >
            ❤️ Liked ({likedCount})
          </Link>
        </div>
      </div>
    </nav>
  );
}