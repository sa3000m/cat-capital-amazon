'use client';

import { useState } from 'react';
import { products, Category } from '@/lib/products';
import { ProductCard } from '@/components/ProductCard';
import { CategoryFilter } from '@/components/CategoryFilter';
import { useStore } from '@/context/StoreContext';
import Image from 'next/image';

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const { language } = useStore();

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  return (
    <div className="container mx-auto px-4 py-4 max-w-[1500px]">
      {/* Hero Banner (Optional, keeping it simple but visual) */}
      <div className="w-full h-48 md:h-64 relative bg-gradient-to-r from-[#232f3e] to-[#37475a] rounded-sm mb-6 flex items-center px-8 md:px-16 overflow-hidden">
        <div className="z-10 text-white max-w-lg">
          <h1 className="text-3xl md:text-5xl font-bold mb-2">
            {language === 'en' ? 'Treat Your Feline Royalty' : 'دلل حيوانك الأليف'}
          </h1>
          <p className="text-lg text-gray-200">
            {language === 'en' ? 'Premium picks for food, play, and rest.' : 'اختيارات مميزة للطعام، اللعب، والراحة.'}
          </p>
        </div>
        {/* Decorative circle */}
        <div className="absolute right-0 top-0 h-full w-1/2 bg-[#febd69] opacity-10 rounded-l-full transform translate-x-1/4" />
      </div>

      <div className="bg-white p-4 shadow-sm rounded-sm mb-6">
        <h2 className="text-xl font-bold mb-4">
          {language === 'en' ? 'Explore Categories' : 'تصفح الفئات'}
        </h2>
        <CategoryFilter selectedCategory={selectedCategory} onSelectCategory={setSelectedCategory} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <div className="text-center py-20 text-gray-500">
          No products found in this category.
        </div>
      )}
    </div>
  );
}
