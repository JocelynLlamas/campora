import { Link } from 'react-router-dom';
import AnimatedSection from './AnimatedSection';
import CoordinateLabel from './CoordinateLabel';
import ProductCard from './ProductCard';
import TopographicBg from './TopographicBg';

const products = [
    { id: 'p001', name: 'Summit Hardshell Pro', category: 'ALPINE // OUTERWEAR', price: '489', material: 'GORE-TEX PRO 3L', weight: '380g', tempRating: '-25°C RATED' },
    { id: 'p002', name: 'Ridgeline Trail Boot', category: 'TREKKING // FOOTWEAR', price: '329', material: 'VIBRAM MEGAGRIP', weight: '680g', tempRating: '-15°C RATED' },
    { id: 'p003', name: 'Expedition Pack 65L', category: 'ALPINE // CARRY', price: '399', material: 'DYNEEMA COMPOSITE', weight: '1,240g', tempRating: 'ALL-SEASON' },
    { id: 'p004', name: 'Base Layer Merino', category: 'BASE // LAYERING', price: '149', material: '200GSM MERINO', weight: '180g', tempRating: '-30°C RATED' },
];

export default function FeaturedCollections({ images }) {
    const productsWithImages = products.map((p, i) => ({
        ...p,
        image: images[i % images.length],
    }));

    return (
        <section id="products" className="relative py-24 md:py-36 px-6 md:px-[8vw] bg-basalt overflow-hidden">
            <TopographicBg opacity={0.03} />

            <div className="relative z-10">
                <AnimatedSection>
                    <CoordinateLabel
                        section="SEC_02"
                        coordinates="46.5197° N, 6.6323° E"
                        className="mb-6"
                    />
                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                        <div>
                            <h2 className="font-inter font-bold text-glacial text-3xl md:text-5xl tracking-tight leading-tight">
                                Technical<br />
                                <span className="text-primary">Gear Lab</span>
                            </h2>
                        </div>
                        <p className="max-w-sm font-inter font-light text-sm text-muted-foreground leading-relaxed">
                            Each piece is field-tested across 14 extreme environments.
                            Engineered for the relentless pursuit of the summit.
                        </p>
                    </div>
                </AnimatedSection>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {productsWithImages.map((product, i) => (
                        <ProductCard key={product.name} product={product} index={i} />
                    ))}
                </div>

                {/* View All */}
                <AnimatedSection delay={0.3}>
                    <div className="mt-16 flex justify-center">
                        <Link to="/catalog/all" className="group inline-flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-glacial transition-colors duration-300">
                            <span className="w-12 h-px bg-copper group-hover:bg-primary group-hover:w-16 transition-all duration-300" />
                            View All Gear
                            <span className="w-12 h-px bg-copper group-hover:bg-primary group-hover:w-16 transition-all duration-300" />
                        </Link>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}