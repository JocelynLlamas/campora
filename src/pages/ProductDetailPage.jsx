import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Shield, RotateCcw, Truck } from 'lucide-react';
import Navbar from '../components/campora/Navbar';
import Footer from '../components/campora/Footer';
import Breadcrumb from '../components/campora/Breadcrumb';
import ProductImageGallery from '../components/campora/ProductImageGallery';
import AddToCartBar from '../components/campora/AddToCartBar';
import CatalogProductCard from '../components/campora/CatalogProductCard';
import CoordinateLabel from '../components/campora/CoordinateLabel';
import AnimatedSection from '../components/campora/AnimatedSection';
import TopographicBg from '../components/campora/TopographicBg';
import { getProductById, getRelatedProducts, CATEGORIES } from '../lib/productData';

const REVIEWS = [
    { author: 'Kira J.', role: 'Alpine Guide', rating: 5, body: 'Performed flawlessly on a 3-day glacial crossing at -22°C. The construction quality is immediately evident — nothing I\'ve tested comes close.' },
    { author: 'Marcus O.', role: 'Expedition Leader', rating: 5, body: 'The fit is dialed for technical movement. I wore it for 14 consecutive hours on a mixed rock and ice approach — zero complaints.' },
    { author: 'Yuna T.', role: 'Trail Runner', rating: 4, body: 'Exceptional build quality. The breathability is outstanding for the level of protection you get. Minor sizing note: size up if you layer heavily.' },
];

export default function ProductDetailPage() {
    const { id } = useParams();
    const product = getProductById(id);

    const [selectedSize, setSelectedSize] = useState(null);
    const [selectedColor, setSelectedColor] = useState(product?.colors?.[0] || null);
    const [activeTab, setActiveTab] = useState('specs');

    if (!product) {
        return (
            <div className="bg-basalt min-h-screen flex items-center justify-center">
                <div className="text-center">
                    <p className="font-mono text-[11px] tracking-widest text-muted-foreground">PRODUCT NOT FOUND</p>
                    <Link to="/" className="mt-4 inline-block font-mono text-[11px] tracking-widest text-primary hover:underline">
                        RETURN HOME
                    </Link>
                </div>
            </div>
        );
    }

    const related = getRelatedProducts(product, 3);
    const catData = CATEGORIES[product.category];

    return (
        <div className="bg-basalt min-h-screen">

            <Navbar />

            <main className="pt-20 md:pt-24">
                {/* Breadcrumb */}
                <div className="px-6 md:px-[8vw] pt-6 pb-4">
                    <Breadcrumb
                        crumbs={[
                            { label: 'Home', href: '/' },
                            { label: 'Gear', href: '/catalog/all' },
                            catData ? { label: catData.label, href: `/catalog/${product.category}` } : null,
                            { label: product.name },
                        ].filter(Boolean)}
                    />
                </div>

                {/* Product Layout */}
                <div className="px-6 md:px-[8vw] grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-20 py-8">
                    {/* Left: Gallery */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7 }}
                        className="lg:sticky lg:top-24 self-start"
                    >
                        <ProductImageGallery images={product.images} productName={product.name} />
                    </motion.div>

                    {/* Right: Info */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.1 }}
                        className="space-y-7 pb-24"
                    >
                        <div>
                            <CoordinateLabel
                                section={product.categoryLabel}
                                coordinates={product.tempRating}
                                className="mb-4"
                            />
                            <h1 className="font-inter font-bold text-glacial text-3xl md:text-4xl tracking-tight leading-tight">
                                {product.name}
                            </h1>

                            {/* Rating */}
                            <div className="flex items-center gap-3 mt-3">
                                <div className="flex items-center gap-1">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'text-primary fill-primary' : 'text-copper/30'}`}
                                        />
                                    ))}
                                </div>
                                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                                    {product.rating} ({product.reviewCount} field reports)
                                </span>
                            </div>

                            {/* Price */}
                            <div className="mt-4 flex items-baseline gap-3">
                                <span className="font-mono text-2xl text-primary font-medium">${product.price}</span>
                                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">USD // FREE SHIPPING OVER $250</span>
                            </div>
                        </div>

                        {/* Short description */}
                        <p className="font-inter font-light text-sm text-muted-foreground leading-[1.75]">
                            {product.shortDesc}
                        </p>

                        {/* Color selector */}
                        {product.colors?.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">COLOR</span>
                                    <span className="font-mono text-[10px] tracking-widest text-glacial">{selectedColor?.name}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    {product.colors.map((color) => (
                                        <button
                                            key={color.name}
                                            onClick={() => setSelectedColor(color)}
                                            title={color.name}
                                            className={`w-8 h-8 rounded-full border-2 transition-all duration-200 ${selectedColor?.name === color.name
                                                    ? 'border-primary scale-110'
                                                    : 'border-copper/30 hover:border-copper/60'
                                                }`}
                                            style={{ backgroundColor: color.hex }}
                                        />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Size selector */}
                        {product.sizes?.length > 0 && (
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">SIZE</span>
                                    {!selectedSize && (
                                        <span className="font-mono text-[10px] tracking-widest text-primary">SELECT SIZE</span>
                                    )}
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {product.sizes.map((size) => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-14 h-10 border font-mono text-[11px] tracking-wider transition-all duration-200 ${selectedSize === size
                                                    ? 'border-primary text-primary bg-primary/5'
                                                    : 'border-copper/20 text-muted-foreground hover:border-copper/50 hover:text-glacial'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Trust badges */}
                        <div className="grid grid-cols-3 gap-3 py-5 border-y border-copper/10">
                            {[
                                { icon: Truck, label: 'Free Shipping', sub: 'On orders $250+' },
                                { icon: RotateCcw, label: 'Free Returns', sub: '60-day window' },
                                { icon: Shield, label: 'Lifetime Warranty', sub: 'We stand by our gear' },
                            ].map(({ icon: Icon, label, sub }) => (
                                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                                    <Icon className="w-4 h-4 text-primary" />
                                    <span className="font-inter text-[11px] font-medium text-glacial">{label}</span>
                                    <span className="font-mono text-[9px] tracking-wide text-muted-foreground">{sub}</span>
                                </div>
                            ))}
                        </div>

                        {/* Tabs: Specs / Reviews */}
                        <div>
                            <div className="flex border-b border-copper/10">
                                {['specs', 'reviews'].map((tab) => (
                                    <button
                                        key={tab}
                                        onClick={() => setActiveTab(tab)}
                                        className={`relative py-3 px-5 font-mono text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${activeTab === tab ? 'text-primary' : 'text-muted-foreground hover:text-glacial'
                                            }`}
                                    >
                                        {tab}
                                        {activeTab === tab && (
                                            <span className="absolute bottom-0 left-0 right-0 h-px bg-primary" />
                                        )}
                                    </button>
                                ))}
                            </div>

                            {activeTab === 'specs' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="mt-4 space-y-0"
                                >
                                    {product.specs.map((spec, i) => (
                                        <div key={i} className={`flex items-center justify-between py-3 ${i < product.specs.length - 1 ? 'border-b border-copper/10' : ''}`}>
                                            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">{spec.label.toUpperCase()}</span>
                                            <span className="font-inter text-sm text-glacial">{spec.value}</span>
                                        </div>
                                    ))}
                                </motion.div>
                            )}

                            {activeTab === 'reviews' && (
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4 }}
                                    className="mt-4 space-y-6"
                                >
                                    {REVIEWS.map((r, i) => (
                                        <div key={i} className={`pb-6 ${i < REVIEWS.length - 1 ? 'border-b border-copper/10' : ''}`}>
                                            <div className="flex items-center gap-1 mb-2">
                                                {[...Array(r.rating)].map((_, j) => (
                                                    <Star key={j} className="w-3 h-3 text-primary fill-primary" />
                                                ))}
                                            </div>
                                            <p className="font-inter text-sm text-glacial/80 leading-relaxed">"{r.body}"</p>
                                            <div className="mt-3 flex items-center gap-2">
                                                <span className="font-inter text-xs font-medium text-glacial">{r.author}</span>
                                                <span className="font-mono text-[9px] tracking-widest text-muted-foreground">// {r.role}</span>
                                            </div>
                                        </div>
                                    ))}
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>

                {/* Sticky Add to Cart */}
                <div className="lg:hidden">
                    <AddToCartBar product={product} selectedSize={selectedSize} selectedColor={selectedColor} />
                </div>
                <div className="hidden lg:block px-6 md:px-[8vw]">
                    <div className="max-w-[50%] ml-auto">
                        <AddToCartBar product={product} selectedSize={selectedSize} selectedColor={selectedColor} />
                    </div>
                </div>

                {/* Related Products */}
                {related.length > 0 && (
                    <section className="relative px-6 md:px-[8vw] py-20 md:py-28 border-t border-copper/10 mt-8">
                        <TopographicBg opacity={0.02} />
                        <div className="relative z-10">
                            <AnimatedSection>
                                <CoordinateLabel
                                    section="RELATED"
                                    coordinates="YOU MAY ALSO NEED"
                                    className="mb-6"
                                />
                                <h2 className="font-inter font-bold text-glacial text-2xl md:text-3xl tracking-tight mb-10">
                                    Complete Your <span className="text-primary">Loadout</span>
                                </h2>
                            </AnimatedSection>
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                                {related.map((p, i) => (
                                    <CatalogProductCard key={p.id} product={p} index={i} />
                                ))}
                            </div>
                        </div>
                    </section>
                )}
            </main>

            <Footer />
        </div>
    );
}