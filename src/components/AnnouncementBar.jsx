import { useState, useEffect } from 'react';

const messages = [
    '🚚 Free Shipping on orders above ₹399',
    '🔥 Limited Time Deal — Upto 30% Off',
    '✨ 100% Redeemable Trial Sets — Try Before You Buy',
    '🎁 Premium Gift Sets Starting ₹825',
];

export default function AnnouncementBar() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsAnimating(true);
            setTimeout(() => {
                setCurrentIndex((prev) => (prev + 1) % messages.length);
                setIsAnimating(false);
            }, 500);
        }, 3500);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="bg-[#1a1a1a] text-white text-xs sm:text-sm py-2.5 px-4 text-center relative overflow-hidden">
            <div
                className={`transition-all duration-500 ease-in-out ${isAnimating
                        ? 'opacity-0 -translate-y-4'
                        : 'opacity-100 translate-y-0'
                    }`}
            >
                <span className="tracking-wide font-light">{messages[currentIndex]}</span>
            </div>
        </div>
    );
}
