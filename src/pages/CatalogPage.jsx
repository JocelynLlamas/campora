import { useState, useMemo } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/campora/Navbar';
import Footer from '../components/campora/Footer';
import Breadcrumb from '../components/campora/Breadcrumb';
import CatalogProductCard from '../components/campora/CatalogProductCard';
import CatalogFilters from '../components/campora/CatalogFilters';
import CoordinateLabel from '../components/campora/CoordinateLabel';
import TopographicBg from '../components/campora/TopographicBg';
import AnimatedSection from '../components/campora/AnimatedSection';
import { CATEGORIES, getProductsByCategory } from '../lib/productData';

const ALL_CATEGORY = {
    id: 'all',
    label: 'All Gear',
    subtitle: 'The complete Terra collection',
    coordinates: '90.0000° N, 0.0000° E',
    heroImage: 'https://media.base44.com/images/public/6a03776fdc3ef06b0897c90e/be763316e_generated_59333287.png',
};

export default function CatalogPage() {
    const { category } = useParams();
    const catData = CATEGORIES[category] || ALL_CATEGORY;

    const [sort, setSort] = useState('featured');
    const [priceRange, setPriceRange] = useState(null);

    const products = useMemo(() => {
        let items = getProductsByCategory(category === 'all' ? null : category);

        if (priceRange) {
            items = items.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);
        }

        switch (sort) {
            case 'price_asc': return [...items].sort((a, b) => a.price - b.price);
            case 'price_desc': return [...items].sort((a, b) => b.price - a.price);
            case 'rating': return [...items].sort((a, b) => b.rating - a.rating);
            case 'new': return [...items].filter(p => p.tags?.includes('new')).concat(items.filter(p => !p.tags?.includes('new')));
            default: return items;
        }
    }, [category, sort, priceRange]);

    // const allCategoryKeys = ['all', ...Object.keys(CATEGORIES)];
    const allCategoryItems = [ALL_CATEGORY, ...Object.values(CATEGORIES)];

    return (
        <div className="bg-basalt min-h-screen">
            <Navbar />

            {/* Hero Banner */}
            <section className="relative h-[50vh] md:h-[55vh] overflow-hidden pt-16">
                <motion.div
                    initial={{ scale: 1.08 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute inset-0"
                >
                    <img
                        src={catData.heroImage}
                        alt={catData.label}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-forest/40 via-forest/30 to-forest" />
                    <div className="absolute inset-0 bg-gradient-to-r from-forest/50 via-transparent to-transparent" />
                </motion.div>
                <TopographicBg opacity={0.03} />

                <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-[8vw] pb-10 md:pb-14">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <CoordinateLabel
                            section="CATALOG"
                            coordinates={catData.coordinates}
                            className="mb-4"
                        />
                        <h1 className="font-inter font-bold text-sand text-4xl md:text-6xl tracking-tight leading-none">
                            {catData.label}
                        </h1>
                        <p className="mt-3 font-inter font-light text-sm text-sand/70 max-w-sm">
                            {catData.subtitle}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Category Pills */}
            <div className="border-b border-copper/10 overflow-x-auto">
                <div className="flex items-center gap-0 px-6 md:px-[8vw] min-w-max">
                    {allCategoryItems.map((cat) => (
                        <Link
                            key={cat.id}
                            to={`/catalog/${cat.id}`}
                            className={`relative py-4 px-5 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 whitespace-nowrap ${(category === cat.id || (!category && cat.id === 'all'))
                                    ? 'text-primary'
                                    : 'text-muted-foreground hover:text-glacial'
                                }`}
                        >
                            {cat.label}
                            {(category === cat.id || (!category && cat.id === 'all')) && (
                                <span className="absolute bottom-0 left-0 right-0 h-px bg-primary" />
                            )}
                        </Link>
                    ))}
                </div>
            </div>

            {/* Main Content */}
            <main className="px-6 md:px-[8vw] py-8 md:py-12">
                {/* Breadcrumb + count */}
                <div className="flex items-center justify-between mb-6">
                    <Breadcrumb
                        crumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Gear', href: '/catalog/all' },
                            { label: catData.label },
                        ]}
                    />
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                        {products.length} ITEMS
                    </span>
                </div>

                {/* Filters */}
                <div className="relative mb-8">
                    <CatalogFilters
                        sort={sort}
                        onSort={setSort}
                        priceRange={priceRange}
                        onPriceRange={setPriceRange}
                    />
                </div>

                {/* Product Grid */}
                {products.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-8">
                        {products.map((p, i) => (
                            <CatalogProductCard key={p.id} product={p} index={i} />
                        ))}
                    </div>
                ) : (
                    <AnimatedSection>
                        <div className="py-24 text-center">
                            <p className="font-mono text-[11px] tracking-widest text-muted-foreground">
                                NO ITEMS MATCH CURRENT FILTERS
                            </p>
                            <button
                                onClick={() => setPriceRange(null)}
                                className="mt-4 font-mono text-[11px] tracking-widest text-primary hover:underline"
                            >
                                CLEAR FILTERS
                            </button>
                        </div>
                    </AnimatedSection>
                )}
            </main>

            <Footer />
        </div>
    );
}