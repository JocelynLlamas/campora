import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { useState } from 'react';

const PRICE_RANGES = [
    { label: 'Under $150', min: 0, max: 150 },
    { label: '$150 – $300', min: 150, max: 300 },
    { label: '$300 – $500', min: 300, max: 500 },
    { label: '$500+', min: 500, max: Infinity },
];

const SORT_OPTIONS = [
    { label: 'Featured', value: 'featured' },
    { label: 'Price: Low to High', value: 'price_asc' },
    { label: 'Price: High to Low', value: 'price_desc' },
    { label: 'Highest Rated', value: 'rating' },
    { label: 'Newest', value: 'new' },
];

export default function CatalogFilters({ sort, onSort, priceRange, onPriceRange }) {
    const [filtersOpen, setFiltersOpen] = useState(false);

    return (
        <div className="flex items-center justify-between py-4 border-b border-copper/10">
            {/* Filter toggle */}
            <button
                onClick={() => setFiltersOpen(!filtersOpen)}
                className={`flex items-center gap-2.5 font-mono text-[11px] tracking-[0.15em] uppercase transition-colors duration-300 ${filtersOpen ? 'text-primary' : 'text-muted-foreground hover:text-glacial'
                    }`}
            >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                Filters
                {priceRange !== null && (
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                )}
            </button>

            {/* Sort */}
            <div className="flex items-center gap-3">
                <span className="hidden sm:block font-mono text-[10px] tracking-widest text-muted-foreground">SORT</span>
                <select
                    value={sort}
                    onChange={(e) => onSort(e.target.value)}
                    className="bg-transparent border border-copper/20 text-glacial font-mono text-[11px] tracking-wider px-3 py-2 focus:outline-none focus:border-primary/40 cursor-pointer"
                >
                    {SORT_OPTIONS.map(o => (
                        <option key={o.value} value={o.value} className="bg-basalt">{o.label}</option>
                    ))}
                </select>
            </div>

            {/* Expanded filters row */}
            <AnimatePresence>
                {filtersOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed left-0 right-0 z-30 bg-basalt/95 backdrop-blur-xl border-b border-copper/10 overflow-hidden"
                        style={{ top: 'auto' }}
                    >
                        <div className="px-6 md:px-[8vw] py-5 flex flex-wrap items-center gap-3">
                            <span className="font-mono text-[10px] tracking-widest text-muted-foreground mr-2">PRICE</span>
                            {PRICE_RANGES.map(r => (
                                <button
                                    key={r.label}
                                    onClick={() => onPriceRange(priceRange?.label === r.label ? null : r)}
                                    className={`font-mono text-[10px] tracking-wider px-4 py-2 border transition-all duration-200 ${priceRange?.label === r.label
                                            ? 'border-primary text-primary'
                                            : 'border-copper/20 text-muted-foreground hover:border-copper/40 hover:text-glacial'
                                        }`}
                                >
                                    {r.label}
                                </button>
                            ))}
                            {priceRange && (
                                <button
                                    onClick={() => onPriceRange(null)}
                                    className="flex items-center gap-1.5 font-mono text-[10px] tracking-wider text-muted-foreground hover:text-glacial transition-colors duration-200 ml-2"
                                >
                                    <X className="w-3 h-3" /> Clear
                                </button>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}