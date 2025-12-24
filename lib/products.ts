export type Category = 'Food' | 'Toys' | 'Beds' | 'Accessories';

export interface Product {
    id: string;
    title: string;
    description: string;
    price: number;
    rating: number;
    reviews: number;
    image: string; // URL
    category: Category;
    isPrime: boolean;
    isBestSeller: boolean;
    amazonLink: string;
}

export const products: Product[] = [
    // Food
    {
        id: '1',
        title: "Taste of the Wild High Prairie Grain-Free Dry Cat Food",
        description: "Roasted venison & bison flavor, high protein for active cats.",
        price: 34.99,
        rating: 4.8,
        reviews: 12500,
        image: "https://placehold.co/400x400/png?text=Taste+of+the+Wild",
        category: 'Food',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B003UVK4C8"
    },
    {
        id: '2',
        title: "Blue Buffalo Wilderness High Protein Natural Adult Wet Cat Food",
        description: "Chicken recipe, grain free, 24 pack.",
        price: 42.50,
        rating: 4.7,
        reviews: 8900,
        image: "https://placehold.co/400x400/png?text=Blue+Buffalo+Wet",
        category: 'Food',
        isPrime: true,
        isBestSeller: false,
        amazonLink: "https://www.amazon.com/dp/B005FGPXDS"
    },
    {
        id: '3',
        title: "Hill's Science Diet Dry Cat Food, Adult, Sensitive Stomach & Skin",
        description: "Chicken & Rice Recipe, gentle digestion support.",
        price: 31.99,
        rating: 4.6,
        reviews: 7200,
        image: "https://placehold.co/400x400/png?text=Hills+Science+Diet",
        category: 'Food',
        isPrime: true,
        isBestSeller: false,
        amazonLink: "https://www.amazon.com/dp/B00063CLB0"
    },

    // Toys
    {
        id: '4',
        title: "SmartyKat Hot Pursuit Electronic Concealed Motion Cat Toy",
        description: "Interative chase toy for hunting instincts.",
        price: 13.99,
        rating: 4.2,
        reviews: 24000,
        image: "https://placehold.co/400x400/png?text=SmartyKat+Toy",
        category: 'Toys',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B000787W54"
    },
    {
        id: '5',
        title: "Yeowww! Catnip Yellow Banana",
        description: "100% Organic Catnip, durable cotton twill.",
        price: 5.99,
        rating: 4.9,
        reviews: 15300,
        image: "https://placehold.co/400x400/png?text=Yeowww+Banana",
        category: 'Toys',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B000AUJFHE"
    },
    {
        id: '6',
        title: "Bergan Turbo Scratcher Cat Toy",
        description: "Scratch pad and ball track in one.",
        price: 11.49,
        rating: 4.7,
        reviews: 11000,
        image: "https://placehold.co/400x400/png?text=Bergan+Scratcher",
        category: 'Toys',
        isPrime: true,
        isBestSeller: false,
        amazonLink: "https://www.amazon.com/dp/B000IYSAIW"
    },

    // Beds
    {
        id: '7',
        title: "Best Friends by Sheri The Original Calming Donut Cat Bed",
        description: "Shag fur, self-warming, machine washable.",
        price: 34.99,
        rating: 4.6,
        reviews: 55000,
        image: "https://placehold.co/400x400/png?text=Donut+Bed",
        category: 'Beds',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B01MV0IX66"
    },
    {
        id: '8',
        title: "Bedsure Orthopedic Cat Bed Cave",
        description: "2-in-1 tent house with removable washable cushion.",
        price: 26.99,
        rating: 4.8,
        reviews: 9800,
        image: "https://placehold.co/400x400/png?text=Bedsure+Cave",
        category: 'Beds',
        isPrime: true,
        isBestSeller: false,
        amazonLink: "https://www.amazon.com/dp/B07GSV232N"
    },
    {
        id: '9',
        title: "PetFusion Ultimate Cat Scratcher Lounge",
        description: "Reversible cardboard scratcher and lounge.",
        price: 49.95,
        rating: 4.8,
        reviews: 18000,
        image: "https://placehold.co/400x400/png?text=PetFusion+Lounge",
        category: 'Beds',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B004X6UEH6"
    },

    // Accessories
    {
        id: '10',
        title: "PetSafe ScoopFree Ultra Self-Cleaning Litter Box",
        description: "Automatic raking, odor control, crystal litter.",
        price: 169.95,
        rating: 4.4,
        reviews: 14000,
        image: "https://placehold.co/400x400/png?text=ScoopFree+Box",
        category: 'Accessories',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B000ELUQGE"
    },
    {
        id: '11',
        title: "Catit Flower Fountain: 3L Water Fountain",
        description: "Triple-action filter, 3 flow settings.",
        price: 27.99,
        rating: 4.5,
        reviews: 23000,
        image: "https://placehold.co/400x400/png?text=Catit+Fountain",
        category: 'Accessories',
        isPrime: true,
        isBestSeller: false,
        amazonLink: "https://www.amazon.com/dp/B0146QXOB0"
    },
    {
        id: '12',
        title: "Hertzko Self Cleaning Slicker Brush",
        description: "Removes mats and tangles gently.",
        price: 15.99,
        rating: 4.6,
        reviews: 45000,
        image: "https://placehold.co/400x400/png?text=Hertzko+Brush",
        category: 'Accessories',
        isPrime: true,
        isBestSeller: true,
        amazonLink: "https://www.amazon.com/dp/B01MJD5ZLB"
    }
];
