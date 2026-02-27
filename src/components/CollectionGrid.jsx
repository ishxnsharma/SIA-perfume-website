import { collections } from '../data/products';
import { useFilter } from '../context/FilterContext';

export default function CollectionGrid() {
    const { applyFilter } = useFilter();

    const handleClick = (e, col) => {
        e.preventDefault();
        applyFilter(col.filterCategory, col.title);
    };

    return (
        <section id="collections" className="py-12 sm:py-16 lg:py-20 bg-neutral-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-amber-600 mb-2 block">
                        Explore
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                        Our Collection
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
                    {collections.map((col) => (
                        <a
                            key={col.id}
                            href="#product-carousel"
                            onClick={(e) => handleClick(e, col)}
                            className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                        >
                            <div className="aspect-square overflow-hidden">
                                <img
                                    src={col.image}
                                    alt={col.title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                            </div>
                            <div className="p-4 sm:p-5">
                                <h3 className="font-semibold text-sm sm:text-base text-gray-900 mb-1">
                                    {col.title}
                                </h3>
                                <p className="text-xs sm:text-sm text-gray-500 mb-3">
                                    {col.startingPrice}
                                </p>
                                <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-medium text-black group-hover:text-amber-600 transition-colors">
                                    Buy Now
                                    <svg
                                        className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
