'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/lib/products';

type Language = 'en' | 'ar';
type Direction = 'ltr' | 'rtl';

interface CartItem extends Product {
    quantity: number;
}

interface StoreContextType {
    language: Language;
    direction: Direction;
    toggleLanguage: () => void;
    cart: CartItem[];
    addToCart: (product: Product) => void;
    removeFromCart: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    isCartOpen: boolean;
    setCartOpen: (open: boolean) => void;
    cartTotal: number;
    cartCount: number;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
    const [language, setLanguage] = useState<Language>('en');
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isCartOpen, setCartOpen] = useState(false);

    // Load state from local storage on mount (optional but good for UX)
    useEffect(() => {
        const savedLang = localStorage.getItem('cat-capital-lang') as Language;
        if (savedLang) setLanguage(savedLang);
        const savedCart = localStorage.getItem('cat-capital-cart');
        if (savedCart) setCart(JSON.parse(savedCart));
    }, []);

    // Save state
    useEffect(() => {
        localStorage.setItem('cat-capital-lang', language);
        localStorage.setItem('cat-capital-cart', JSON.stringify(cart));

        // Update document direction
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.lang = language;
    }, [language, cart]);

    const direction = language === 'ar' ? 'rtl' : 'ltr';

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ar' : 'en');
    };

    const addToCart = (product: Product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item =>
                    item.id === product.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setCartOpen(true);
    };

    const removeFromCart = (productId: string) => {
        setCart(prev => prev.filter(item => item.id !== productId));
    };

    const updateQuantity = (productId: string, quantity: number) => {
        setCart(prev => {
            if (quantity <= 0) return prev.filter(item => item.id !== productId);
            return prev.map(item =>
                item.id === productId ? { ...item, quantity } : item
            );
        });
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

    return (
        <StoreContext.Provider value={{
            language,
            direction,
            toggleLanguage,
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            isCartOpen,
            setCartOpen,
            cartTotal,
            cartCount
        }}>
            {children}
        </StoreContext.Provider>
    );
}

export function useStore() {
    const context = useContext(StoreContext);
    if (context === undefined) {
        throw new Error('useStore must be used within a StoreProvider');
    }
    return context;
}
