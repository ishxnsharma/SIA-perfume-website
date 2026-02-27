import { useState, useEffect, useRef } from 'react';
import { useCart } from '../context/CartContext';
import { useFilter } from '../context/FilterContext';
import MobileMenu from './MobileMenu';

const navLinks = [
    {
        label: 'New Arrivals',
        href: '#',
        filterAction: { category: 'all', label: 'New Arrivals' },
    },
    {
        label: 'Game Changer Set',
        href: '#trial-sets',
        submenu: [
            { label: 'For Him', filterAction: { category: 'men', label: 'For Him' } },
            { label: 'For Her', filterAction: { category: 'women', label: 'For Her' } },
            { label: 'Oud Unisex', filterAction: { category: 'oud', label: 'Oud Unisex' } },
            { label: 'Experience Set', filterAction: { category: 'all', label: 'Experience Set' } },
        ],
    },
    {
        label: '100ml Parfum',
        href: '#product-carousel',
        submenu: [
            { label: 'Men', filterAction: { category: 'men', label: 'Men' } },
            { label: 'Women', filterAction: { category: 'women', label: 'Women' } },
            { label: 'Unisex', filterAction: { category: 'unisex', label: 'Unisex' } },
            { label: 'Oud', filterAction: { category: 'oud', label: 'Oud' } },
        ],
    },
    {
        label: 'Gift Sets',
        href: '#collections',
        filterAction: { category: 'all', label: 'Gift Sets' },
    },
    {
        label: 'Build Your Own Box',
        href: '#collections',
        filterAction: { category: 'all', label: 'Build Your Own Box' },
    },
    {
        label: 'Shop All',
        href: '#product-carousel',
        filterAction: { category: 'all', label: 'All Perfumes' },
    },
    { label: 'About Us', href: '#' },
];

export default function Header() {
    const { cartCount, setIsCartOpen } = useCart();
    const { applyFilter } = useFilter();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [activeDropdown, setActiveDropdown] = useState(null);
    const searchInputRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 40);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (isSearchOpen && searchInputRef.current) {
            searchInputRef.current.focus();
        }
    }, [isSearchOpen]);

    const handleNavClick = (e, link) => {
        if (link.filterAction) {
            e.preventDefault();
            applyFilter(link.filterAction.category, link.filterAction.label);
            setActiveDropdown(null);
        }
    };

    const handleSubClick = (e, sub) => {
        e.preventDefault();
        if (sub.filterAction) {
            applyFilter(sub.filterAction.category, sub.filterAction.label);
        }
        setActiveDropdown(null);
    };

    return (
        <>
            <header
                className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled
                    ? 'bg-white/95 backdrop-blur-md shadow-lg'
                    : 'bg-white'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        {/* Left: Hamburger (mobile) */}
                        <div className="flex items-center gap-3 lg:hidden">
                            <button
                                onClick={() => setIsMobileMenuOpen(true)}
                                className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                                aria-label="Open menu"
                            >
                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                            </button>
                        </div>

                        {/* Logo */}
                        <a href="#" className="flex-shrink-0 lg:mr-10" onClick={(e) => { e.preventDefault(); applyFilter('all', 'All Perfumes'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}>
                            <img
                                src="/images/sia-logo.png"
                                alt="SIA"
                                className="h-10 lg:h-12 w-auto object-contain"
                            />
                        </a>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center gap-1 flex-1">
                            {navLinks.map((link) => (
                                <div
                                    key={link.label}
                                    className="relative group"
                                    onMouseEnter={() => link.submenu && setActiveDropdown(link.label)}
                                    onMouseLeave={() => setActiveDropdown(null)}
                                >
                                    <a
                                        href={link.href}
                                        onClick={(e) => handleNavClick(e, link)}
                                        className="px-3 py-2 text-sm font-medium text-gray-700 hover:text-black transition-colors relative whitespace-nowrap"
                                    >
                                        {link.label}
                                        {link.submenu && (
                                            <svg className="w-3.5 h-3.5 inline-block ml-1 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                            </svg>
                                        )}
                                        <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-black scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
                                    </a>

                                    {/* Dropdown */}
                                    {link.submenu && activeDropdown === link.label && (
                                        <div className="absolute top-full left-0 bg-white shadow-xl rounded-b-lg py-2 min-w-[180px] border border-gray-100 animate-in fade-in slide-in-from-top-1 duration-200">
                                            {link.submenu.map((sub) => (
                                                <a
                                                    key={sub.label}
                                                    href="#product-carousel"
                                                    onClick={(e) => handleSubClick(e, sub)}
                                                    className="block px-4 py-2.5 text-sm text-gray-600 hover:text-black hover:bg-gray-50 transition-colors cursor-pointer"
                                                >
                                                    {sub.label}
                                                </a>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </nav>

                        {/* Right: Icons */}
                        <div className="flex items-center gap-2 sm:gap-3">
                            {/* Search */}
                            <button
                                onClick={() => setIsSearchOpen(!isSearchOpen)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                                aria-label="Search"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                                </svg>
                            </button>

                            {/* Account */}
                            <a
                                href="#"
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors hidden sm:block"
                                aria-label="Account"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                                </svg>
                            </a>

                            {/* Cart */}
                            <button
                                onClick={() => setIsCartOpen(true)}
                                className="p-2 hover:bg-gray-100 rounded-full transition-colors relative"
                                aria-label="Cart"
                            >
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                </svg>
                                {cartCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 bg-black text-white text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce-once">
                                        {cartCount}
                                    </span>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <div
                    className={`overflow-hidden transition-all duration-300 border-t border-gray-100 ${isSearchOpen ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                >
                    <div className="max-w-2xl mx-auto px-4 py-3">
                        <div className="relative">
                            <input
                                ref={searchInputRef}
                                type="text"
                                placeholder="Search our store..."
                                className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-full text-sm focus:outline-none focus:border-black focus:ring-1 focus:ring-black transition-colors"
                            />
                            <svg
                                className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-gray-400"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={1.5}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Menu */}
            <MobileMenu
                isOpen={isMobileMenuOpen}
                onClose={() => setIsMobileMenuOpen(false)}
                navLinks={navLinks}
            />
        </>
    );
}
