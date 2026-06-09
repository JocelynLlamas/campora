import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Check } from 'lucide-react';
import { useCart } from '../../lib/CartContext';

export default function AddToCartBar({ product, selectedSize, selectedColor }) {
    const [added, setAdded] = useState(false);
    const [qty, setQty] = useState(1);
    const { addItem } = useCart();

    const handleAdd = () => {
        if (!selectedSize) return;
        addItem(product, selectedSize, selectedColor, qty);
        setAdded(true);
        setTimeout(() => setAdded(false), 2500);
    };

    const canAdd = selectedSize && selectedColor;

    return (
        <div className="sticky bottom-0 z-30 bg-basalt/90 backdrop-blur-xl border-t border-copper/10 py-4 px-6 md:px-0">
            <div className="flex items-center gap-4">
                {/* Qty */}
                <div className="flex items-center border border-copper/20 shrink-0">
                    <button
                        onClick={() => setQty(Math.max(1, qty - 1))}
                        className="w-10 h-12 flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors duration-200 font-mono text-lg"
                    >
                        −
                    </button>
                    <span className="w-8 text-center font-mono text-sm text-glacial">{qty}</span>
                    <button
                        onClick={() => setQty(qty + 1)}
                        className="w-10 h-12 flex items-center justify-center text-muted-foreground hover:text-glacial transition-colors duration-200 font-mono text-lg"
                    >
                        +
                    </button>
                </div>

                {/* Add to cart */}
                <button
                    onClick={handleAdd}
                    disabled={!canAdd}
                    className={`flex-1 flex items-center justify-center gap-3 h-12 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300 ${added
                            ? 'bg-copper/50 text-glacial cursor-default'
                            : canAdd
                                ? 'bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer'
                                : 'bg-muted/60 text-muted-foreground cursor-not-allowed'
                        }`}
                >
                    <AnimatePresence mode="wait">
                        {added ? (
                            <motion.span
                                key="added"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex items-center gap-2"
                            >
                                <Check className="w-4 h-4" />
                                Added to Loadout
                            </motion.span>
                        ) : (
                            <motion.span
                                key="add"
                                initial={{ opacity: 0, y: 5 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -5 }}
                                className="flex items-center gap-2"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                {!selectedSize ? 'Select Size to Continue' : `Add to Loadout — $${product.price * qty}`}
                            </motion.span>
                        )}
                    </AnimatePresence>
                </button>
            </div>

            {/* Weight data */}
            <div className="mt-2 flex items-center gap-4 font-mono text-[9px] tracking-widest text-muted-foreground">
                <span>ITEM WEIGHT // {product.weight}</span>
                <span className="w-px h-3 bg-copper/20" />
                <span>LOADOUT: {qty} ITEM{qty > 1 ? 'S' : ''}</span>
            </div>
        </div>
    );
}