export default function HeroSection() {
    return (
        <section className="relative w-full h-[60vh] sm:h-[70vh] lg:h-[85vh] overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/images/hero-banner.png"
                    alt="SIA Premium Fragrances"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="relative z-10 h-full flex items-center">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
                    <div className="max-w-xl">
                        <span className="inline-block text-amber-400 text-xs sm:text-sm font-medium tracking-[0.2em] uppercase mb-3 sm:mb-4 animate-fade-in-up">
                            Premium Fragrances
                        </span>
                        <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-4 sm:mb-6">
                            Against
                            <br />
                            the{' '}
                            <span className="italic font-light bg-gradient-to-r from-amber-200 to-amber-400 bg-clip-text text-transparent">
                                Ordinary
                            </span>
                        </h1>
                        <p className="text-gray-300 text-sm sm:text-base lg:text-lg leading-relaxed mb-6 sm:mb-8 max-w-md">
                            Discover luxury fragrances crafted for the bold. Long-lasting,
                            premium scents that define your signature.
                        </p>
                        <div className="flex flex-wrap gap-3 sm:gap-4">
                            <a
                                href="#collections"
                                className="group inline-flex items-center gap-2 bg-white text-black px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-semibold text-sm sm:text-base hover:bg-amber-400 hover:text-black transition-all duration-300 active:scale-95"
                            >
                                Shop Now
                                <svg
                                    className="w-4 h-4 group-hover:translate-x-1 transition-transform"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                    strokeWidth={2}
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                                </svg>
                            </a>
                            <a
                                href="#trial-sets"
                                className="inline-flex items-center gap-2 border border-white/40 text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full font-medium text-sm sm:text-base hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                            >
                                Try Game Changer Set
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 hidden sm:block animate-bounce">
                <svg className="w-5 h-5 text-white/60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                </svg>
            </div>
        </section>
    );
}
