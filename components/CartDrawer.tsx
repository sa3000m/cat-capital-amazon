'use client';

import { useStore } from '@/context/StoreContext';
import { X, Minus, Plus, Trash2 } from 'lucide-react';
import Image from 'next/image';
import { useEffect } from 'react';

export function CartDrawer() {
    const { isCartOpen, setCartOpen, cart, cartTotal, removeFromCart, updateQuantity, language, cartCount } = useStore();

    // Prevent scroll when open
    useEffect(() => {
        if (isCartOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
    }, [isCartOpen]);

    return (
        <>
            {/* Overlay */}
            {isCartOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-[100] transition-opacity backdrop-blur-sm"
                    onClick={() => setCartOpen(false)}
                />
            )}

            {/* Drawer */}
            <div className={`fixed inset-0 z-[101] pointer-events-none flex justify-end`}>
                <div
                    className={`
            bg-white h-full w-full max-w-md shadow-2xl transform transition-transform duration-300 pointer-events-auto flex flex-col
            ${isCartOpen ? 'translate-x-0' : 'ltr:translate-x-full rtl:-translate-x-full'}
          `}
                >
                    {/* Header */}
                    <div className="bg-[#f3f3f3] p-4 border-b border-gray-200 flex items-center justify-between">
                        <h2 className="text-lg font-bold">
                            {language === 'en' ? `Shopping Cart (${cartCount})` : `عربة التسوق (${cartCount})`}
                        </h2>
                        <button
                            onClick={() => setCartOpen(false)}
                            className="p-1 hover:bg-white rounded-md transition-colors"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    {/* Items */}
                    <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4">
                        {cart.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full text-gray-500 gap-2">
                                <p className="text-lg">{language === 'en' ? 'Your Amazon Cart is empty' : 'عربة تسوق أمازون فارغة'}</p>
                                <button
                                    onClick={() => setCartOpen(false)}
                                    className="text-[#007185] hover:underline hover:text-[#c7511f]"
                                >
                                    {language === 'en' ? 'Shop today\'s deals' : 'تسوق عروض اليوم'}
                                </button>
                            </div>
                        ) : (
                            cart.map(item => (
                                <div key={item.id} className="flex gap-3 bg-white p-2 border border-gray-100 rounded-sm">
                                    <div className="relative w-20 h-20 flex-shrink-0">
                                        <Image
                                            src={item.image}
                                            alt={item.title}
                                            fill
                                            className="object-contain p-1"
                                            unoptimized
                                        />
                                    </div>
                                    <div className="flex-1 flex flex-col justify-between">
                                        <h4 className="text-sm font-medium line-clamp-2 text-[#007185]">{item.title}</h4>
                                        <div className="font-bold text-[#b12704] text-sm">${item.price}</div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <div className="flex items-center border border-gray-300 rounded-md shadow-sm bg-[#f0f2f2]">
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                    className="p-1 hover:bg-[#d5d9d9] px-2"
                                                >
                                                    <Minus className="w-3 h-3" />
                                                </button>
                                                <span className="w-8 text-center text-sm font-medium bg-white border-x border-gray-300 py-0.5">
                                                    {item.quantity}
                                                </span>
                                                <button
                                                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                    className="p-1 hover:bg-[#d5d9d9] px-2"
                                                >
                                                    <Plus className="w-3 h-3" />
                                                </button>
                                            </div>
                                            <button
                                                onClick={() => removeFromCart(item.id)}
                                                className="text-gray-500 hover:text-red-700 p-1"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    {/* Footer */}
                    {cart.length > 0 && (
                        <div className="bg-[#f3f3f3] p-4 border-t border-gray-200">
                            <div className="flex justify-between items-center mb-4">
                                <span className="text-lg">{language === 'en' ? 'Subtotal' : 'المجموع الفرعي'}</span>
                                <span className="text-xl font-bold text-[#b12704]">${cartTotal.toFixed(2)}</span>
                            </div>
                            <button className="w-full bg-[#ffd814] hover:bg-[#f7ca00] border border-[#fcd200] py-3 rounded-lg shadow-sm font-medium text-black">
                                {language === 'en' ? 'Proceed to Checkout' : 'تابع عملية الشراء'}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}
