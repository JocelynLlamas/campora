import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowRight, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useCart } from '../lib/CartContext';
import Navbar from '../components/campora/Navbar';
import Footer from '../components/campora/Footer';
import TopographicBg from '../components/campora/TopographicBg';
import AnimatedSection from '../components/campora/AnimatedSection';
import CoordinateLabel from '../components/campora/CoordinateLabel';
import { ALL_PRODUCTS } from '../lib/productData';
import CatalogProductCard from '../components/campora/CatalogProductCard';

const SUGGESTED = ALL_PRODUCTS.slice(0, 3);

function CartLineItem({ item }) {
    const { removeItem, updateQty } = useCart();
    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, height: 0, marginBottom: 0, paddingTop: 0, paddingBottom: 0 }}
            transition={{ duration: 0.35 }}
            className="flex gap-5 md:gap-8 py-6 border-b border-copper/10"
        >
            {/* Image */}
            <div className="relative w-24 h-28 md:w-28 md:h-32 shrink-0 overflow-hidden bg-muted">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                <div className="absolute top-2 left-2 w-3 h-3 border-l border-t border-copper/30" />
                <div className="absolute bottom-2 right-2 w-3 h-3 border-r border-b border-copper/30" />
            </div>

            {/* Details */}
            <div className="flex-1 flex flex-col justify-between min-w-0">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <p className="font-inter text-base font-medium text-glacial leading-snug">{item.product.name}</p>
                            <div className="mt-1 flex items-center gap-2 font-mono text-[9px] tracking-widest text-muted-foreground">
                                {item.size && <span>{item.size}</span>}
                                {item.color && <><span>·</span><span>{item.color.name}</span></>}
                                <span>·</span>
                                <span>{item.product.weight}</span>
                            </div>
                        </div>
                        <p className="font-mono text-base text-primary font-medium shrink-0">
                            ${item.product.price * item.qty}
                        </p>
                    </div>
                </div>

                <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center border border-copper/20 h-9">
                        <button onClick={() => updateQty(item.key, item.qty - 1)} className="w-9 h-full flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors">
                            <Minus className="w-3 h-3" />
                        </button>
                        <motion.span key={item.qty} initial={{ scale: 0.8 }} animate={{ scale: 1 }} className="w-8 text-center font-mono text-sm text-glacial">
                            {item.qty}
                        </motion.span>
                        <button onClick={() => updateQty(item.key, item.qty + 1)} className="w-9 h-full flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors">
                            <Plus className="w-3 h-3" />
                        </button>
                    </div>
                    <button onClick={() => removeItem(item.key)} className="flex items-center gap-1.5 font-mono text-[9px] tracking-widest text-muted-foreground hover:text-destructive transition-colors duration-200">
                        <Trash2 className="w-3.5 h-3.5" />
                        REMOVE
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

export default function CartPage() {
    const { items, subtotal, totalItems } = useCart();
    const shipping = subtotal >= 250 ? 0 : 18;
    const total = subtotal + shipping;

    return (
        <div className="bg-basalt min-h-screen">
            <Navbar />

            <main className="pt-24 pb-32">
                <div className="relative px-6 md:px-[8vw]">
                    <TopographicBg opacity={0.015} />

                    <div className="relative z-10">
                        {/* Header */}
                        <AnimatedSection>
                            <div className="mb-10">
                                <CoordinateLabel section="LOADOUT" coordinates={`${totalItems} ITEM${totalItems !== 1 ? 'S' : ''}`} className="mb-3" />
                                <h1 className="font-inter font-bold text-glacial text-3xl md:text-4xl tracking-tight">
                                    Your <span className="text-primary">Loadout</span>
                                </h1>
                            </div>
                        </AnimatedSection>

                        {items.length === 0 ? (
                            <AnimatedSection>
                                <div className="flex flex-col items-center justify-center py-28 gap-6">
                                    <div className="w-20 h-20 border border-copper/20 flex items-center justify-center">
                                        <ShoppingBag className="w-8 h-8 text-copper/30" />
                                    </div>
                                    <div className="text-center">
                                        <p className="font-inter font-light text-muted-foreground">Your loadout is empty.</p>
                                        <p className="font-mono text-[9px] tracking-widest text-muted-foreground/50 mt-1">GEAR UP FOR YOUR NEXT EXPEDITION</p>
                                    </div>
                                    <Link to="/catalog/all" className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-primary hover:underline">
                                        <ArrowLeft className="w-3.5 h-3.5" />
                                        CONTINUE BROWSING
                                    </Link>
                                </div>
                            </AnimatedSection>
                        ) : (
                            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 xl:gap-20">
                                {/* Items */}
                                <div>
                                    <AnimatePresence>
                                        {items.map(item => <CartLineItem key={item.key} item={item} />)}
                                    </AnimatePresence>
                                    <Link to="/catalog/all" className="mt-6 inline-flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors">
                                        <ArrowLeft className="w-3.5 h-3.5" />
                                        CONTINUE SHOPPING
                                    </Link>
                                </div>

                                {/* Summary */}
                                <div className="lg:sticky lg:top-28 self-start">
                                    <AnimatedSection delay={0.1}>
                                        <div className="border border-copper/10 bg-card p-6 space-y-4">
                                            <h3 className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">Order Summary</h3>

                                            <div className="space-y-3 pt-2">
                                                <div className="flex justify-between font-inter text-sm">
                                                    <span className="text-muted-foreground">Subtotal ({totalItems} items)</span>
                                                    <span className="text-glacial">${subtotal}</span>
                                                </div>
                                                <div className="flex justify-between font-inter text-sm">
                                                    <span className="text-muted-foreground">Shipping</span>
                                                    <span className={shipping === 0 ? 'text-primary font-medium' : 'text-glacial'}>
                                                        {shipping === 0 ? 'FREE' : `$${shipping}`}
                                                    </span>
                                                </div>
                                                {shipping > 0 && (
                                                    <p className="font-mono text-[9px] tracking-wide text-muted-foreground/60">
                                                        FREE SHIPPING ON ORDERS OVER $250
                                                    </p>
                                                )}
                                            </div>

                                            <div className="border-t border-copper/10 pt-4 flex justify-between items-baseline">
                                                <span className="font-mono text-[10px] tracking-widest text-muted-foreground">TOTAL</span>
                                                <motion.span key={total} initial={{ opacity: 0.5 }} animate={{ opacity: 1 }} className="font-mono text-xl text-primary font-medium">
                                                    ${total}
                                                </motion.span>
                                            </div>

                                            <Link
                                                to="/checkout"
                                                className="flex items-center justify-center gap-3 w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-200 mt-2"
                                            >
                                                Proceed to Checkout
                                                <ArrowRight className="w-4 h-4" />
                                            </Link>

                                            {/* Trust signals */}
                                            <div className="pt-2 space-y-1.5">
                                                {['Free returns within 60 days', 'Lifetime product warranty', 'Secure SSL checkout'].map(t => (
                                                    <p key={t} className="font-mono text-[9px] tracking-widest text-muted-foreground/60 flex items-center gap-2">
                                                        <span className="w-1 h-1 rounded-full bg-primary/60" />
                                                        {t.toUpperCase()}
                                                    </p>
                                                ))}
                                            </div>
                                        </div>
                                    </AnimatedSection>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Suggested */}
                <section className="px-6 md:px-[8vw] py-20 mt-16 border-t border-copper/10">
                    <AnimatedSection>
                        <CoordinateLabel section="SUGGESTED" coordinates="COMPLETE YOUR KIT" className="mb-6" />
                        <h2 className="font-inter font-bold text-glacial text-2xl md:text-3xl tracking-tight mb-10">
                            You May Also <span className="text-primary">Need</span>
                        </h2>
                    </AnimatedSection>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                        {SUGGESTED.map((p, i) => <CatalogProductCard key={p.id} product={p} index={i} />)}
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}