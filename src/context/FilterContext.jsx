import { createContext, useContext, useState, useCallback } from 'react';

const FilterContext = createContext();

export const FilterProvider = ({ children }) => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [filterLabel, setFilterLabel] = useState('All Perfumes');

    const applyFilter = useCallback((category, label) => {
        setActiveFilter(category);
        setFilterLabel(label);

        // Scroll to the product carousel section
        setTimeout(() => {
            const el = document.getElementById('product-carousel');
            if (el) {
                const headerOffset = 90;
                const elementPosition = el.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;
                window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
            }
        }, 50);
    }, []);

    const clearFilter = useCallback(() => {
        setActiveFilter('all');
        setFilterLabel('All Perfumes');
    }, []);

    return (
        <FilterContext.Provider
            value={{ activeFilter, filterLabel, applyFilter, clearFilter }}
        >
            {children}
        </FilterContext.Provider>
    );
};

export const useFilter = () => {
    const context = useContext(FilterContext);
    if (!context) {
        throw new Error('useFilter must be used within a FilterProvider');
    }
    return context;
};
