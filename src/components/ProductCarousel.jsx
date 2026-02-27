import { useRef, useState, useMemo } from 'react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useFilter } from '../context/FilterContext';

function StarRating({ rating }) {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
        if (i <= Math.floor(rating)) {
            stars.push(
                <svg key={i} className="w-3.5 h-3.5 text-amber-400 fill-amber-400" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            );
        } else if (i === Math.ceil(rating) && rating % 1 !== 0) {
            stars.push(
                <svg key={i} className="w-3.5 h-3.5 text-amber-400" viewBox="0 0 20 20">
                    <defs>
                        <linearGradient id={`half-${i}`}>
                            <stop offset="50%" stopColor="currentColor" />
                            <stop offset="50%" stopColor="#d1d5db" />
                        </linearGradient>
                    </defs>
                    <path fill={`url(#half-${i})`} d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            );
        } else {
            stars.push(
                <svg key={i} className="w-3.5 h-3.5 text-gray-300 fill-gray-300" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
            );
        }
    }
    return <div className="flex items-center gap-0.5">{stars}</div>;
}

function ProductCard({ product }) {
    const { addItem } = useCart();
    const [isAdding, setIsAdding] = useState(false);

    const handleAddToCart = () => {
        setIsAdding(true);
        addItem(product);
        setTimeout(() => setIsAdding(false), 600);
    };

    return (
        <div className="group flex-shrink-0 w-[260px] sm:w-[280px] lg:w-[300px] snap-start">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full flex flex-col">
                {/* Image */}
                <div className="relative aspect-square overflow-hidden bg-gray-50">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Discount badge */}
                    <div className="absolute top-3 right-3">
                        <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-full">
                            {product.discount}% OFF
                        </span>
                    </div>
                    {/* Quick add overlay */}
                    <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                        <button
                            onClick={handleAddToCart}
                            disabled={isAdding}
                            className={`w-full py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${isAdding
                                    ? 'bg-green-500 text-white'
                                    : 'bg-black text-white hover:bg-gray-800 active:scale-95'
                                }`}
                        >
                            {isAdding ? '✓ Added!' : 'Add to Cart'}
                        </button>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col">
                    {/* Rating */}
                    <div className="flex items-center gap-2 mb-2">
                        <StarRating rating={product.rating} />
                        <span className="text-xs text-gray-400">{product.reviews} reviews</span>
                    </div>

                    {/* Subtitle */}
                    <p className="text-[11px] text-gray-400 uppercase tracking-wider mb-1">
                        {product.subtitle}
                    </p>

                    {/* Name */}
                    <h3 className="font-semibold text-sm text-gray-900 mb-2">
                        {product.name} | {product.size}
                    </h3>

                    {/* Price */}
                    <div className="flex items-center gap-2 mb-3">
                        <span className="text-base font-bold text-gray-900">
                            ₹{product.price.toLocaleString()}
                        </span>
                        <span className="text-sm text-gray-400 line-through">
                            ₹{product.originalPrice.toLocaleString()}
                        </span>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mt-auto">
                        {product.tags.map((tag) => (
                            <span
                                key={tag}
                                className="text-[10px] font-medium text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full"
                            >
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>

                {/* Mobile add to cart */}
                <div className="px-4 pb-4 lg:hidden">
                    <button
                        onClick={handleAddToCart}
                        disabled={isAdding}
                        className={`w-full py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${isAdding
                                ? 'bg-green-500 text-white'
                                : 'bg-black text-white hover:bg-gray-800 active:scale-95'
                            }`}
                    >
                        {isAdding ? '✓ Added!' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
}

const filterTabs = [
    { key: 'all', label: 'All' },
    { key: 'men', label: 'For Men' },
    { key: 'women', label: 'For Women' },
    { key: 'unisex', label: 'Unisex' },
    { key: 'oud', label: 'Oud' },
];

export default function ProductCarousel() {
    const scrollRef = useRef(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const { activeFilter, filterLabel, applyFilter, clearFilter } = useFilter();

    const filteredProducts = useMemo(() => {
        if (activeFilter === 'all') return products;
        return products.filter((p) => p.category === activeFilter);
    }, [activeFilter]);

    const checkScroll = () => {
        if (scrollRef.current) {
            const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
            setCanScrollLeft(scrollLeft > 10);
            setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
        }
    };

    const scroll = (direction) => {
        if (scrollRef.current) {
            const amount = 320;
            scrollRef.current.scrollBy({
                left: direction === 'left' ? -amount : amount,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section id="product-carousel" className="py-12 sm:py-16 lg:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 sm:mb-8 gap-4">
                    <div>
                        <span className="text-xs font-medium tracking-[0.2em] uppercase text-amber-600 mb-2 block">
                            Bestsellers
                        </span>
                        <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                            Full Size Upgrade
                        </h2>
                    </div>

                    {/* Arrow controls (desktop) */}
                    <div className="hidden sm:flex items-center gap-2">
                        <button
                            onClick={() => scroll('left')}
                            disabled={!canScrollLeft}
                            className={`p-2.5 rounded-full border transition-all ${canScrollLeft
                                    ? 'border-gray-300 hover:bg-black hover:text-white hover:border-black'
                                    : 'border-gray-200 text-gray-300 cursor-not-allowed'
                                }`}
                            aria-label="Scroll left"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                            </svg>
                        </button>
                        <button
                            onClick={() => scroll('right')}
                            disabled={!canScrollRight}
                            className={`p-2.5 rounded-full border transition-all ${canScrollRight
                                    ? 'border-gray-300 hover:bg-black hover:text-white hover:border-black'
                                    : 'border-gray-200 text-gray-300 cursor-not-allowed'
                                }`}
                            aria-label="Scroll right"
                        >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
                    {filterTabs.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => applyFilter(tab.key, tab.label)}
                            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 whitespace-nowrap flex-shrink-0 ${activeFilter === tab.key
                                    ? 'bg-black text-white shadow-md'
                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                    {activeFilter !== 'all' && (
                        <button
                            onClick={clearFilter}
                            className="px-3 py-2 rounded-full text-xs font-medium text-red-500 bg-red-50 hover:bg-red-100 transition-colors flex items-center gap-1 flex-shrink-0"
                        >
                            <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                            Clear
                        </button>
                    )}
                </div>

                {/* Active filter indicator */}
                {activeFilter !== 'all' && (
                    <p className="text-sm text-gray-500 mb-4">
                        Showing <span className="font-semibold text-black">{filterLabel}</span> — {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
                    </p>
                )}

                {/* Carousel / Grid */}
                <div className="relative -mx-4 sm:mx-0">
                    {filteredProducts.length > 0 ? (
                        <div
                            ref={scrollRef}
                            onScroll={checkScroll}
                            className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 sm:px-0 pb-4 scrollbar-hide"
                            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
                        >
                            {filteredProducts.map((product) => (
                                <ProductCard key={product.id} product={product} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16">
                            <p className="text-gray-400 text-sm">No products found in this category.</p>
                            <button
                                onClick={clearFilter}
                                className="mt-3 text-sm text-black underline underline-offset-4 hover:no-underline"
                            >
                                Show all products
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
