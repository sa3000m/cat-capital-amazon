'use client';

import { Category } from '@/lib/products';
import { cn } from '@/lib/utils';
import { useStore } from '@/context/StoreContext';

interface CategoryFilterProps {
    selectedCategory: Category | 'All';
    onSelectCategory: (category: Category | 'All') => void;
}

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
    const categories: (Category | 'All')[] = ['All', 'Food', 'Toys', 'Beds', 'Accessories'];
    const { language } = useStore();

    const translations: Record<string, string> = {
        'All': 'الكل',
        'Food': 'طعام',
        'Toys': 'ألعاب',
        'Beds': 'أسرة',
        'Accessories': 'إكسسوارات'
    };

    return (
        <div className="flex gap-4 overflow-x-auto py-4 border-b border-gray-200 mask-linear-fade">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => onSelectCategory(cat)}
                    className={cn(
                        "whitespace-nowrap px-4 py-2 text-sm font-medium transition-colors relative hover:text-[#c7511f]",
                        selectedCategory === cat
                            ? "text-[#c7511f] border-b-2 border-[#c7511f]"
                            : "text-gray-700"
                    )}
                >
                    {language === 'en' ? cat : translations[cat]}
                </button>
            ))}
        </div>
    );
}
