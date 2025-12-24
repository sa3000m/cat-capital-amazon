'use client';

import { Product } from '@/lib/products';
import { useStore } from '@/context/StoreContext';
import { Star, Check, ExternalLink } from 'lucide-react';
import Image from 'next/image';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addToCart, language } = useStore();

    const renderStars = (rating: number) => {
        return (
            <div className="flex text-[#fea21d] gap-0.5">
                {[...Array(5)].map((_, i) => (
                    <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(rating) ? 'fill-current' : 'text-gray-300'}`}
                        strokeWidth={1}
                    />
                ))}
                <span className="text-[#007185] text-sm hover:underline hover:text-[#c7511f] cursor-pointer ms-1">
                    {product.reviews.toLocaleString()}
                </span>
            </div>
        );
    };

    return (
        <div className="bg-white border border-gray-200 rounded-sm p-4 hover:shadow-lg transition-transform flex flex-col h-full relative">
            {/* Best Seller Badge */}
            {product.isBestSeller && (
                <div className="absolute top-0 start-0 bg-[#c7511f] text-white text-xs font-bold px-2 py-1 rounded-br-sm z-10 skew-x-[-10deg] ms-[-4px] shadow-sm">
                    {language === 'en' ? 'Best Seller' : 'الأكثر مبيعاً'}
                </div>
            )}

            {/* Image Area */}
            <div className="relative w-full aspect-square mb-2 bg-white flex items-center justify-center p-2 cursor-pointer">
                <Image
                    src={product.image}
                    alt={product.title}
                    fill
                    className="object-contain hover:scale-105 transition-transform duration-200"
                    unoptimized // For placeholder images
                />
            </div>

            {/* Content */}
            <div className="flex-1 flex flex-col gap-1">
                <h3 className="text-base font-medium line-clamp-3 hover:text-[#c7511f] hover:underline cursor-pointer leading-snug">
                    {product.title}
                </h3>

                {renderStars(product.rating)}

                <div className="text-xs text-gray-500 mb-1">1K+ bought in past month</div>

                <div className="mt-auto">
                    {/* Price */}
                    <div className="flex items-baseline gap-1 my-1">
                        <span className="text-xs align-top relative top-[3px]">$</span>
                        <span className="text-2xl font-bold text-[#0f1111]">{Math.floor(product.price)}</span>
                        <span className="text-xs align-top relative top-[3px]">{Math.round((product.price % 1) * 100).toString().padStart(2, '0')}</span>
                    </div>

                    {/* Prime */}
                    {product.isPrime && (
                        <div className="flex items-center gap-1 mb-2">
                            <span className="text-[#00a8e1] font-bold italic font-sans text-sm">prime</span>
                            <span className="text-xs text-[#565959]">
                                {language === 'en' ? 'Two-Day' : 'توصيل خلال يومين'}
                            </span>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col gap-2 mt-2">
                        <button
                            onClick={() => addToCart(product)}
                            className="bg-[#ffd814] hover:bg-[#f7ca00] text-black text-sm py-1.5 px-3 rounded-full shadow-sm border border-[#fcd200] active:scale-[0.98] transition-transform font-medium"
                        >
                            {language === 'en' ? 'Add to Cart' : 'أضف إلى العربة'}
                        </button>

                        <a
                            href={product.amazonLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-[#fa8900] hover:bg-[#e37b00] text-white text-sm py-1.5 px-3 rounded-full shadow-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform font-bold"
                        >
                            {language === 'en' ? 'Buy on Amazon' : 'اشترِ من أمازون'} <ExternalLink className="w-3 h-3" />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}
