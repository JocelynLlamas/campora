import { createContext, useContext, useState, useCallback } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
    const [items, setItems] = useState([]);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);

    const addItem = useCallback((product, size, color, qty = 1) => {
        setItems(prev => {
            const key = `${product.id}-${size}-${color?.name}`;
            const existing = prev.find(i => i.key === key);
            if (existing) {
                return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
            }
            return [...prev, { key, product, size, color, qty }];
        });
        setIsDrawerOpen(true);
    }, []);

    const removeItem = useCallback((key) => {
        setItems(prev => prev.filter(i => i.key !== key));
    }, []);

    const updateQty = useCallback((key, qty) => {
        if (qty < 1) return;
        setItems(prev => prev.map(i => i.key === key ? { ...i, qty } : i));
    }, []);

    const clearCart = useCallback(() => setItems([]), []);

    const totalItems = items.reduce((sum, i) => sum + i.qty, 0);
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);

    return (
        <CartContext.Provider value={{
            items, totalItems, subtotal,
            addItem, removeItem, updateQty, clearCart,
            isDrawerOpen, setIsDrawerOpen,
        }}>
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const ctx = useContext(CartContext);
    if (!ctx) throw new Error('useCart must be used within CartProvider');
    return ctx;
}