import { trialSets } from '../data/products';
import { useFilter } from '../context/FilterContext';

export default function TrialSetGrid() {
    const { applyFilter } = useFilter();

    const handleClick = (e, set) => {
        e.preventDefault();
        applyFilter(set.filterCategory, set.title);
    };

    return (
        <section id="trial-sets" className="py-12 sm:py-16 lg:py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-amber-600 mb-2 block">
                        Try Before You Buy
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight">
                        Game Changer Trial Set
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6">
                    {trialSets.map((set) => (
                        <a
                            key={set.id}
                            href="#product-carousel"
                            onClick={(e) => handleClick(e, set)}
                            className="group relative overflow-hidden rounded-2xl aspect-[3/4] bg-gray-100 cursor-pointer"
                        >
                            <img
                                src={set.image}
                                alt={set.title}
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Badge */}
                            {set.badge && (
                                <div className="absolute top-3 left-3 sm:top-4 sm:left-4">
                                    <span className="inline-block bg-amber-400 text-black text-[10px] sm:text-xs font-bold px-2.5 py-1 rounded-full tracking-wide">
                                        {set.badge}
                                    </span>
                                </div>
                            )}

                            {/* Title */}
                            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5">
                                <h3 className="text-white font-semibold text-sm sm:text-base lg:text-lg leading-tight">
                                    {set.title}
                                </h3>
                                <div className="flex items-center gap-1 mt-2 text-white/70 text-xs sm:text-sm group-hover:text-amber-400 transition-colors">
                                    <span>Shop Now</span>
                                    <svg
                                        className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                        strokeWidth={2}
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                    </svg>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
