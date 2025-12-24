'use client';

import { ShoppingCart, Search, Menu, Globe } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export function Navbar() {
    const { cartCount, setCartOpen, language, toggleLanguage } = useStore();

    return (
        <nav className="bg-[#131921] text-white sticky top-0 z-50">
            <div className="container mx-auto px-4 py-2 flex items-center gap-4 justify-between">
                {/* Mobile Menu & Logo */}
                <div className="flex items-center gap-2">
                    <Menu className="w-6 h-6 md:hidden cursor-pointer" />
                    <Link href="/" className="font-bold text-2xl tracking-tighter flex items-center gap-1">
                        Cat<span className="text-[#febd69]">Capital</span>
                        <span className="text-xs text-gray-300 font-normal self-end mb-1">.com</span>
                    </Link>
                </div>

                {/* Search Bar - Hidden on small mobile */}
                <div className="hidden md:flex flex-1 max-w-2xl mx-4">
                    <div className="flex w-full rounded-md overflow-hidden bg-white text-black h-10 focus-within:ring-2 focus-within:ring-[#febd69]">
                        <div className="bg-gray-100 px-3 flex items-center text-xs text-gray-500 border-e border-gray-300 cursor-pointer hover:bg-gray-200 transition-colors">
                            {language === 'en' ? 'All' : 'الكل'}
                        </div>
                        <input
                            type="text"
                            className="flex-1 px-3 outline-none w-full"
                            placeholder={language === 'en' ? 'Search Amazon...' : 'بحث في أمازون...'}
                        />
                        <button className="bg-[#febd69] px-4 hover:bg-[#f3a847] transition-colors flex items-center justify-center">
                            <Search className="w-5 h-5 text-[#131921]" />
                        </button>
                    </div>
                </div>

                {/* Right Side Actions */}
                <div className="flex items-center gap-4 sm:gap-6 text-sm">
                    {/* Language Toggle */}
                    <button
                        onClick={toggleLanguage}
                        className="flex items-center gap-1 hover:outline outline-1 outline-white p-1 rounded-sm cursor-pointer"
                    >
                        <Globe className="w-4 h-4" />
                        <span className="font-bold">{language.toUpperCase()}</span>
                    </button>

                    {/* Account Placeholder */}
                    <div className="hidden sm:block cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm leading-tight">
                        <div className="text-xs">{language === 'en' ? 'Hello, Guest' : 'مرحباً، زائر'}</div>
                        <div className="font-bold">{language === 'en' ? 'Account & Lists' : 'الحساب والقوائم'}</div>
                    </div>

                    {/* Returns Placeholder */}
                    <div className="hidden sm:block cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm leading-tight">
                        <div className="text-xs">{language === 'en' ? 'Returns' : 'الإرجاع'}</div>
                        <div className="font-bold">{language === 'en' ? '& Orders' : '& طلباتك'}</div>
                    </div>

                    {/* Cart */}
                    <div
                        className="relative flex items-center cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm"
                        onClick={() => setCartOpen(true)}
                    >
                        <ShoppingCart className="w-8 h-8" />
                        <span className="absolute top-0 start-1/2 -ms-2 font-bold text-[#febd69] text-sm w-4 text-center">
                            {cartCount}
                        </span>
                        <span className="font-bold hidden sm:block mt-3 ms-1">
                            {language === 'en' ? 'Cart' : 'العربة'}
                        </span>
                    </div>
                </div>
            </div>

            {/* Sub-nav (Categories) - Optional but adds Amazon feel */}
            <div className="bg-[#232f3e] text-white text-sm py-1.5 px-4 overflow-x-auto flex gap-4 whitespace-nowrap">
                <div className="flex items-center gap-1 font-bold cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm">
                    <Menu className="w-4 h-4" />
                    {language === 'en' ? 'All' : 'الكل'}
                </div>
                {['Best Sellers', 'Today\'s Deals', 'Customer Service', 'New Releases', 'Pet Supplies'].map((item, i) => (
                    <span key={i} className="cursor-pointer hover:outline outline-1 outline-white p-1 rounded-sm px-2">
                        {language === 'en' ? item : 'عروض اليوم'}
                    </span>
                ))}
            </div>
        </nav>
    );
}
