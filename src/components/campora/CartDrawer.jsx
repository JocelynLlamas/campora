import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, ArrowRight, Minus, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../lib/CartContext';

function CartItem({ item }) {
    const { removeItem, updateQty } = useCart();

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20, height: 0 }}
            transition={{ duration: 0.3 }}
            className="flex gap-4 py-5 border-b border-copper/10"
        >
            {/* Thumbnail */}
            <div className="relative w-20 h-24 shrink-0 overflow-hidden bg-muted">
                <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                <div className="absolute top-1 left-1 w-3 h-3 border-l border-t border-copper/30" />
                <div className="absolute bottom-1 right-1 w-3 h-3 border-r border-b border-copper/30" />
            </div>

            {/* Details */}
            <div className="flex-1 min-w-0">
                <p className="font-inter text-sm font-medium text-glacial leading-snug truncate pr-2">
                    {item.product.name}
                </p>
                <div className="mt-1 flex items-center gap-2 font-mono text-[9px] tracking-widest text-muted-foreground">
                    {item.size && <span>{item.size}</span>}
                    {item.color && <><span>·</span><span>{item.color.name}</span></>}
                </div>
                <p className="mt-1.5 font-mono text-[11px] text-primary font-medium">
                    ${item.product.price * item.qty}
                </p>

                <div className="mt-3 flex items-center justify-between">
                    {/* Qty Controls */}
                    <div className="flex items-center border border-copper/20 h-8">
                        <button
                            onClick={() => updateQty(item.key, item.qty - 1)}
                            className="w-7 h-full flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors"
                        >
                            <Minus className="w-3 h-3" />
                        </button>
                        <motion.span
                            key={item.qty}
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-6 text-center font-mono text-[11px] text-glacial"
                        >
                            {item.qty}
                        </motion.span>
                        <button
                            onClick={() => updateQty(item.key, item.qty + 1)}
                            className="w-7 h-full flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors"
                        >
                            <Plus className="w-3 h-3" />
                        </button>
                    </div>

                    {/* Remove */}
                    <button
                        onClick={() => removeItem(item.key)}
                        className="text-muted-foreground hover:text-destructive transition-colors duration-200 p-1"
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

export default function CartDrawer() {
    const { items, subtotal, totalItems, isDrawerOpen, setIsDrawerOpen } = useCart();

    return (
        <AnimatePresence>
            {isDrawerOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        key="backdrop"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="fixed inset-0 z-[90] bg-forest/40 backdrop-blur-sm"
                        onClick={() => setIsDrawerOpen(false)}
                    />

                    {/* Drawer */}
                    <motion.div
                        key="drawer"
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 bottom-0 z-[100] w-full max-w-md bg-sand border-l border-copper/20 flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between px-6 py-5 border-b border-copper/10 shrink-0">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="w-4 h-4 text-primary" />
                                <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-glacial">
                                    Loadout
                                </span>
                                {totalItems > 0 && (
                                    <motion.span
                                        key={totalItems}
                                        initial={{ scale: 1.3 }}
                                        animate={{ scale: 1 }}
                                        className="w-5 h-5 rounded-full bg-primary flex items-center justify-center font-mono text-[9px] text-primary-foreground font-bold"
                                    >
                                        {totalItems}
                                    </motion.span>
                                )}
                            </div>
                            <button
                                onClick={() => setIsDrawerOpen(false)}
                                className="w-9 h-9 flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {/* Items */}
                        <div className="flex-1 overflow-y-auto px-6">
                            <AnimatePresence>
                                {items.length === 0 ? (
                                    <motion.div
                                        key="empty"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="flex flex-col items-center justify-center h-full gap-5 py-20"
                                    >
                                        <div className="w-16 h-16 border border-copper/20 flex items-center justify-center">
                                            <ShoppingBag className="w-6 h-6 text-copper/40" />
                                        </div>
                                        <div className="text-center">
                                            <p className="font-inter font-light text-sm text-muted-foreground">Your loadout is empty.</p>
                                            <p className="font-mono text-[9px] tracking-widest text-muted-foreground/60 mt-1">GEAR UP FOR YOUR NEXT EXPEDITION</p>
                                        </div>
                                        <Link
                                            to="/catalog/all"
                                            onClick={() => setIsDrawerOpen(false)}
                                            className="font-mono text-[10px] tracking-widest text-primary hover:underline"
                                        >
                                            BROWSE GEAR →
                                        </Link>
                                    </motion.div>
                                ) : (
                                    <div>
                                        {items.map(item => (
                                            <CartItem key={item.key} item={item} />
                                        ))}
                                    </div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="shrink-0 px-6 py-5 border-t border-copper/10 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">SUBTOTAL</span>
                                    <motion.span
                                        key={subtotal}
                                        initial={{ opacity: 0.5, y: -4 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="font-mono text-lg text-primary font-medium"
                                    >
                                        ${subtotal}
                                    </motion.span>
                                </div>
                                <p className="font-mono text-[9px] tracking-widest text-muted-foreground/60">
                                    SHIPPING {'&'} TAXES CALCULATED AT CHECKOUT
                                </p>

                                <Link
                                    to="/checkout"
                                    onClick={() => setIsDrawerOpen(false)}
                                    className="flex items-center justify-center gap-3 w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-200"
                                >
                                    Checkout
                                    <ArrowRight className="w-4 h-4" />
                                </Link>

                                <Link
                                    to="/cart"
                                    onClick={() => setIsDrawerOpen(false)}
                                    className="flex items-center justify-center gap-2 w-full h-10 border border-copper/20 hover:border-copper/50 text-muted-foreground hover:text-glacial font-mono text-[10px] tracking-[0.15em] uppercase transition-all duration-200"
                                >
                                    View Full Cart
                                </Link>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}