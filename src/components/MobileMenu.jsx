import { useState } from 'react';
import { useFilter } from '../context/FilterContext';

export default function MobileMenu({ isOpen, onClose, navLinks }) {
    const [expandedItem, setExpandedItem] = useState(null);
    const { applyFilter } = useFilter();

    const handleLinkClick = (e, link) => {
        if (link.filterAction) {
            e.preventDefault();
            applyFilter(link.filterAction.category, link.filterAction.label);
            onClose();
        } else if (!link.submenu) {
            onClose();
        }
    };

    const handleSubClick = (e, sub) => {
        e.preventDefault();
        if (sub.filterAction) {
            applyFilter(sub.filterAction.category, sub.filterAction.label);
        }
        onClose();
    };

    return (
        <>
            {/* Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 z-[60] transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
                    }`}
                onClick={onClose}
            />

            {/* Drawer */}
            <div
                className={`fixed top-0 left-0 bottom-0 w-[85%] max-w-sm bg-white z-[70] overflow-y-auto transition-transform duration-300 ease-out ${isOpen ? 'translate-x-0' : '-translate-x-full'
                    }`}
            >
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-gray-100">
                    <img src="/images/sia-logo.png" alt="SIA" className="h-8" />
                    <button
                        onClick={onClose}
                        className="p-1.5 hover:bg-gray-100 rounded-full transition-colors"
                        aria-label="Close menu"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Navigation */}
                <nav className="py-2">
                    {navLinks.map((link) => (
                        <div key={link.label}>
                            <div className="flex items-center justify-between">
                                <a
                                    href={link.href || '#'}
                                    className="flex-1 px-6 py-3.5 text-[15px] font-medium text-gray-800 hover:bg-gray-50 transition-colors"
                                    onClick={(e) => {
                                        if (link.submenu) {
                                            e.preventDefault();
                                            setExpandedItem(
                                                expandedItem === link.label ? null : link.label
                                            );
                                        } else {
                                            handleLinkClick(e, link);
                                        }
                                    }}
                                >
                                    {link.label}
                                </a>
                                {link.submenu && (
                                    <button
                                        onClick={() =>
                                            setExpandedItem(
                                                expandedItem === link.label ? null : link.label
                                            )
                                        }
                                        className="px-4 py-3.5 text-gray-400"
                                    >
                                        <svg
                                            className={`w-4 h-4 transition-transform duration-200 ${expandedItem === link.label ? 'rotate-180' : ''
                                                }`}
                                            fill="none"
                                            viewBox="0 0 24 24"
                                            stroke="currentColor"
                                            strokeWidth={2}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                                        </svg>
                                    </button>
                                )}
                            </div>

                            {/* Submenu */}
                            {link.submenu && (
                                <div
                                    className={`overflow-hidden transition-all duration-300 ${expandedItem === link.label ? 'max-h-60' : 'max-h-0'
                                        }`}
                                >
                                    <div className="bg-gray-50 py-1">
                                        {link.submenu.map((sub) => (
                                            <a
                                                key={sub.label}
                                                href="#product-carousel"
                                                className="block px-10 py-2.5 text-sm text-gray-600 hover:text-black transition-colors cursor-pointer"
                                                onClick={(e) => handleSubClick(e, sub)}
                                            >
                                                {sub.label}
                                            </a>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* Bottom actions */}
                <div className="border-t border-gray-100 p-4 mt-4 space-y-3">
                    <a
                        href="#"
                        className="flex items-center gap-3 px-2 py-2.5 text-sm text-gray-600 hover:text-black transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                        Log In
                    </a>
                    <a
                        href="#"
                        className="flex items-center gap-3 px-2 py-2.5 text-sm text-gray-600 hover:text-black transition-colors"
                    >
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
                        </svg>
                        Search
                    </a>
                </div>

                {/* Social */}
                <div className="px-6 py-4 border-t border-gray-100">
                    <p className="text-xs text-gray-400 uppercase tracking-wider mb-3">Follow Us</p>
                    <div className="flex items-center gap-4">
                        {['Instagram', 'YouTube', 'LinkedIn', 'Facebook'].map((s) => (
                            <a key={s} href="#" className="text-gray-400 hover:text-black transition-colors text-xs">
                                {s}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
