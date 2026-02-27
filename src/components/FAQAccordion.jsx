import { useState } from 'react';
import { faqData } from '../data/products';

function FAQItem({ faq, isOpen, onToggle }) {
    return (
        <div className="border-b border-gray-200 last:border-b-0">
            <button
                onClick={onToggle}
                className="flex items-center justify-between w-full py-5 px-1 text-left group"
            >
                <span className="text-sm sm:text-base font-medium text-gray-900 pr-4 group-hover:text-amber-600 transition-colors">
                    {faq.question}
                </span>
                <span
                    className={`flex-shrink-0 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-black border-black rotate-180' : 'group-hover:border-gray-400'
                        }`}
                >
                    <svg
                        className={`w-4 h-4 transition-colors ${isOpen ? 'text-white' : 'text-gray-500'}`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
                    </svg>
                </span>
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-40 opacity-100 pb-5' : 'max-h-0 opacity-0'
                    }`}
            >
                <p className="text-sm text-gray-600 leading-relaxed px-1">{faq.answer}</p>
            </div>
        </div>
    );
}

export default function FAQAccordion() {
    const [openIndex, setOpenIndex] = useState(null);

    return (
        <section className="py-12 sm:py-16 lg:py-20 bg-neutral-50">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-12">
                    <span className="text-xs font-medium tracking-[0.2em] uppercase text-amber-600 mb-2 block">
                        Got Questions?
                    </span>
                    <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight mb-3">
                        FAQs
                    </h2>
                    <p className="text-sm sm:text-base text-gray-500 max-w-md mx-auto">
                        Curiosity didn&apos;t kill the cat — it just brought you here! You got
                        questions. We&apos;ve got answers.
                    </p>
                </div>

                {/* Accordion */}
                <div className="bg-white rounded-2xl shadow-sm p-4 sm:p-6">
                    {faqData.map((faq, index) => (
                        <FAQItem
                            key={index}
                            faq={faq}
                            isOpen={openIndex === index}
                            onToggle={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
