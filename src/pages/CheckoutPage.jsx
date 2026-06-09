import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mountain, Lock, ChevronRight, Check, CreditCard, Truck, ArrowLeft } from 'lucide-react';
import { useCart } from '../lib/CartContext';

const STEPS = ['Shipping', 'Payment', 'Review'];

function StepIndicator({ current }) {
    return (
        <div className="flex items-center gap-0">
            {STEPS.map((step, i) => (
                <div key={step} className="flex items-center">
                    <div className="flex items-center gap-2">
                        <div className={`w-7 h-7 flex items-center justify-center border font-mono text-[10px] transition-all duration-300 ${i < current ? 'bg-primary border-primary text-primary-foreground' :
                            i === current ? 'border-primary text-primary' :
                                'border-copper/20 text-muted-foreground'
                            }`}>
                            {i < current ? <Check className="w-3.5 h-3.5" /> : i + 1}
                        </div>
                        <span className={`hidden sm:block font-mono text-[10px] tracking-widest uppercase transition-colors duration-300 ${i === current ? 'text-glacial' : i < current ? 'text-primary' : 'text-muted-foreground'
                            }`}>
                            {step}
                        </span>
                    </div>
                    {i < STEPS.length - 1 && (
                        <div className={`w-10 sm:w-16 h-px mx-3 transition-colors duration-300 ${i < current ? 'bg-primary' : 'bg-copper/20'}`} />
                    )}
                </div>
            ))}
        </div>
    );
}

function ShippingForm({ data, setData, onNext }) {
    const fields = [
        { key: 'firstName', label: 'First Name', half: true },
        { key: 'lastName', label: 'Last Name', half: true },
        { key: 'email', label: 'Email Address', half: false },
        { key: 'address', label: 'Street Address', half: false },
        { key: 'city', label: 'City', half: true },
        { key: 'postal', label: 'Postal Code', half: true },
        { key: 'country', label: 'Country', half: true },
        { key: 'phone', label: 'Phone (optional)', half: true },
    ];

    return (
        <motion.div key="shipping" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
            <div className="flex items-center gap-3 mb-8">
                <Truck className="w-4 h-4 text-primary" />
                <h2 className="font-inter font-semibold text-glacial text-lg tracking-tight">Shipping Information</h2>
            </div>

            <div className="flex flex-wrap gap-4">
                {fields.map(f => (
                    <div key={f.key} className={`flex flex-col gap-1.5 ${f.half ? 'w-full sm:flex-1 sm:min-w-[45%]' : 'w-full'}`}>
                        <label className="font-mono text-[9px] tracking-widest text-muted-foreground uppercase">{f.label}</label>
                        <input
                            type={f.key === 'email' ? 'email' : 'text'}
                            value={data[f.key] || ''}
                            onChange={e => setData(d => ({ ...d, [f.key]: e.target.value }))}
                            className="h-11 px-4 bg-transparent border border-copper/20 font-inter text-sm text-glacial placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/60 transition-colors duration-200"
                            placeholder={f.label}
                        />
                    </div>
                ))}
            </div>

            {/* Shipping options */}
            <div className="mt-8 space-y-3">
                <p className="font-mono text-[9px] tracking-widest text-muted-foreground uppercase mb-3">Shipping Method</p>
                {[
                    { id: 'standard', label: 'Standard Delivery', sub: '5-7 business days', price: 'Free on orders $250+' },
                    { id: 'express', label: 'Express Delivery', sub: '2-3 business days', price: '$18' },
                    { id: 'overnight', label: 'Overnight', sub: 'Next business day', price: '$38' },
                ].map(opt => (
                    <label key={opt.id} className={`flex items-center justify-between px-4 py-3.5 border cursor-pointer transition-all duration-200 ${(data.shipping || 'standard') === opt.id ? 'border-primary/60 bg-primary/5' : 'border-copper/15 hover:border-copper/35'
                        }`}>
                        <div className="flex items-center gap-3">
                            <div className={`w-4 h-4 border-2 rounded-full flex items-center justify-center transition-colors ${(data.shipping || 'standard') === opt.id ? 'border-primary' : 'border-copper/30'
                                }`}>
                                {(data.shipping || 'standard') === opt.id && <div className="w-2 h-2 rounded-full bg-primary" />}
                            </div>
                            <div>
                                <p className="font-inter text-sm text-glacial">{opt.label}</p>
                                <p className="font-mono text-[9px] tracking-wider text-muted-foreground">{opt.sub}</p>
                            </div>
                        </div>
                        <span className="font-mono text-xs text-primary">{opt.price}</span>
                        <input type="radio" name="shipping" value={opt.id} className="sr-only" checked={(data.shipping || 'standard') === opt.id} onChange={() => setData(d => ({ ...d, shipping: opt.id }))} />
                    </label>
                ))}
            </div>

            <button onClick={onNext} className="mt-8 flex items-center justify-center gap-3 w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-200">
                Continue to Payment
                <ChevronRight className="w-4 h-4" />
            </button>
        </motion.div>
    );
}

function PaymentForm({ onNext, onBack }) {
    const [cardData, setCardData] = useState({ number: '', name: '', expiry: '', cvv: '' });

    return (
        <motion.div key="payment" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
            <div className="flex items-center gap-3 mb-8">
                <CreditCard className="w-4 h-4 text-primary" />
                <h2 className="font-inter font-semibold text-glacial text-lg tracking-tight">Payment Method</h2>
            </div>

            {/* Card selector */}
            <div className="flex gap-3 mb-8">
                {['Credit Card', 'PayPal', 'Apple Pay'].map((m, i) => (
                    <button key={m} className={`flex-1 h-10 border font-mono text-[9px] tracking-widest transition-all duration-200 ${i === 0 ? 'border-primary text-primary bg-primary/5' : 'border-copper/15 text-muted-foreground hover:border-copper/30'
                        }`}>
                        {m.toUpperCase()}
                    </button>
                ))}
            </div>

            {/* Card illustration */}
            <div className="relative mb-8 h-40 bg-gradient-to-br from-muted to-card border border-copper/15 p-5 overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute top-4 left-4 w-32 h-32 border border-glacial rounded-full" />
                    <div className="absolute -top-8 right-12 w-48 h-48 border border-glacial rounded-full" />
                </div>
                <div className="relative z-10 flex flex-col justify-between h-full">
                    <div className="flex items-center justify-between">
                        <Mountain className="w-5 h-5 text-primary" />
                        <span className="font-mono text-[10px] tracking-widest text-muted-foreground">CAMPORA CARD</span>
                    </div>
                    <div>
                        <p className="font-mono text-lg text-glacial tracking-[0.2em]">
                            {cardData.number ? cardData.number.replace(/(.{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                        </p>
                        <div className="flex items-center justify-between mt-2">
                            <p className="font-inter text-xs text-muted-foreground">{cardData.name || 'CARD HOLDER'}</p>
                            <p className="font-mono text-xs text-muted-foreground">{cardData.expiry || 'MM/YY'}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="space-y-4">
                {[
                    { key: 'number', label: 'Card Number', placeholder: '0000 0000 0000 0000' },
                    { key: 'name', label: 'Cardholder Name', placeholder: 'As it appears on card' },
                ].map(f => (
                    <div key={f.key}>
                        <label className="font-mono text-[9px] tracking-widest text-muted-foreground uppercase block mb-1.5">{f.label}</label>
                        <input
                            value={cardData[f.key]}
                            onChange={e => setCardData(d => ({ ...d, [f.key]: e.target.value }))}
                            className="w-full h-11 px-4 bg-transparent border border-copper/20 font-inter text-sm text-glacial placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/60 transition-colors duration-200"
                            placeholder={f.placeholder}
                        />
                    </div>
                ))}
                <div className="flex gap-4">
                    {[{ key: 'expiry', label: 'Expiry', placeholder: 'MM / YY' }, { key: 'cvv', label: 'CVV', placeholder: '•••' }].map(f => (
                        <div key={f.key} className="flex-1">
                            <label className="font-mono text-[9px] tracking-widest text-muted-foreground uppercase block mb-1.5">{f.label}</label>
                            <input
                                value={cardData[f.key]}
                                onChange={e => setCardData(d => ({ ...d, [f.key]: e.target.value }))}
                                className="w-full h-11 px-4 bg-transparent border border-copper/20 font-inter text-sm text-glacial placeholder:text-muted-foreground/40 focus:outline-none focus:border-primary/60 transition-colors duration-200"
                                placeholder={f.placeholder}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="flex gap-3 mt-8">
                <button onClick={onBack} className="flex items-center justify-center gap-2 h-12 px-6 border border-copper/20 text-muted-foreground hover:text-glacial hover:border-copper/50 font-mono text-[10px] tracking-widest transition-all duration-200">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    BACK
                </button>
                <button onClick={onNext} className="flex-1 flex items-center justify-center gap-3 h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-200">
                    Review Order
                    <ChevronRight className="w-4 h-4" />
                </button>
            </div>
        </motion.div>
    );
}

function ReviewStep({ onBack, onComplete }) {
    const { items, subtotal, clearCart } = useCart();
    const shippingCost = subtotal >= 250 ? 0 : 18;
    const total = subtotal + shippingCost;

    return (
        <motion.div key="review" initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.4 }}>
            <div className="flex items-center gap-3 mb-8">
                <Check className="w-4 h-4 text-primary" />
                <h2 className="font-inter font-semibold text-glacial text-lg tracking-tight">Review Your Order</h2>
            </div>

            <div className="space-y-3 mb-6">
                {items.map(item => (
                    <div key={item.key} className="flex items-center gap-4 py-3 border-b border-copper/10">
                        <div className="w-14 h-16 shrink-0 overflow-hidden bg-muted">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-inter text-sm text-glacial">{item.product.name}</p>
                            <p className="font-mono text-[9px] tracking-widest text-muted-foreground mt-0.5">
                                {item.size} · {item.color?.name} · QTY {item.qty}
                            </p>
                        </div>
                        <span className="font-mono text-sm text-primary shrink-0">${item.product.price * item.qty}</span>
                    </div>
                ))}
            </div>

            {/* Totals */}
            <div className="bg-card border border-copper/10 p-4 space-y-3 mb-8">
                {[
                    { label: 'Subtotal', value: `$${subtotal}` },
                    { label: 'Shipping', value: shippingCost === 0 ? 'FREE' : `$${shippingCost}` },
                    { label: 'Tax', value: '$0 (tax-free)' },
                ].map(({ label, value }) => (
                    <div key={label} className="flex justify-between font-inter text-sm">
                        <span className="text-muted-foreground">{label}</span>
                        <span className="text-glacial">{value}</span>
                    </div>
                ))}
                <div className="border-t border-copper/10 pt-3 flex justify-between">
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">TOTAL</span>
                    <span className="font-mono text-lg text-primary font-medium">${total}</span>
                </div>
            </div>

            <div className="flex gap-3">
                <button onClick={onBack} className="flex items-center justify-center gap-2 h-12 px-6 border border-copper/20 text-muted-foreground hover:text-glacial hover:border-copper/50 font-mono text-[10px] tracking-widest transition-all duration-200">
                    <ArrowLeft className="w-3.5 h-3.5" />
                    BACK
                </button>
                <button onClick={() => { clearCart(); onComplete(); }} className="flex-1 flex items-center justify-center gap-3 h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-[11px] tracking-[0.2em] uppercase transition-colors duration-200">
                    <Lock className="w-3.5 h-3.5" />
                    Place Order
                </button>
            </div>
        </motion.div>
    );
}

function SuccessStep() {
    return (
        <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }} className="flex flex-col items-center justify-center py-16 gap-6 text-center">
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', damping: 15, delay: 0.1 }}
                className="w-20 h-20 border border-primary/40 flex items-center justify-center bg-primary/5"
            >
                <Check className="w-8 h-8 text-primary" />
            </motion.div>
            <div>
                <p className="font-mono text-[10px] tracking-widest text-primary mb-2">ORDER CONFIRMED</p>
                <h2 className="font-inter font-bold text-glacial text-2xl md:text-3xl tracking-tight">Gear is on its way.</h2>
                <p className="font-inter font-light text-sm text-muted-foreground mt-3 max-w-sm mx-auto">
                    Your order has been placed and you'll receive a confirmation shortly. Average dispatch: 1 business day.
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-4">
                <Link to="/catalog/all" className="flex items-center justify-center gap-2 h-11 px-8 border border-copper/20 text-muted-foreground hover:text-glacial hover:border-copper/50 font-mono text-[10px] tracking-widest transition-all duration-200">
                    CONTINUE SHOPPING
                </Link>
                <Link to="/" className="flex items-center justify-center gap-2 h-11 px-8 bg-primary hover:bg-primary/90 text-primary-foreground font-mono text-[10px] tracking-widest transition-colors duration-200">
                    RETURN HOME
                </Link>
            </div>
        </motion.div>
    );
}

export default function CheckoutPage() {
    const [step, setStep] = useState(0);
    const [shippingData, setShippingData] = useState({ shipping: 'standard' });
    // const { totalItems } = useCart();

    return (
        <div className="bg-basalt min-h-screen">
            {/* Minimal Header */}
            <header className="fixed top-0 left-0 right-0 z-50 bg-basalt/90 backdrop-blur-xl border-b border-copper/10">
                <div className="flex items-center justify-between h-16 px-6 md:px-[8vw]">
                    <Link to="/" className="flex items-center gap-2.5">
                        <Mountain className="w-4 h-4 text-primary" />
                        <span className="font-inter font-semibold text-sm tracking-[0.25em] uppercase text-glacial">Campora</span>
                    </Link>
                    {step < 3 && <StepIndicator current={step} />}
                    <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest text-muted-foreground">
                        <Lock className="w-3 h-3" />
                        <span className="hidden sm:block">SECURE CHECKOUT</span>
                    </div>
                </div>
            </header>

            <main className="pt-24 pb-20 px-6 md:px-[8vw]">
                <div className="max-w-5xl mx-auto">
                    {step < 3 && (
                        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-12 xl:gap-20">
                            {/* Form Area */}
                            <div>
                                <AnimatePresence mode="wait">
                                    {step === 0 && <ShippingForm data={shippingData} setData={setShippingData} onNext={() => setStep(1)} />}
                                    {step === 1 && <PaymentForm onNext={() => setStep(2)} onBack={() => setStep(0)} />}
                                    {step === 2 && <ReviewStep shipping={shippingData} onBack={() => setStep(1)} onComplete={() => setStep(3)} />}
                                </AnimatePresence>
                            </div>

                            {/* Order Summary Sidebar */}
                            <div className="lg:sticky lg:top-28 self-start">
                                <OrderSummarySidebar />
                            </div>
                        </div>
                    )}

                    {step === 3 && <SuccessStep />}
                </div>
            </main>
        </div>
    );
}

function OrderSummarySidebar() {
    const { items, subtotal } = useCart();
    const shipping = subtotal >= 250 ? 0 : 18;

    return (
        <div className="border border-copper/10 bg-card p-5 space-y-4">
            <h3 className="font-mono text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Order Summary</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
                {items.map(item => (
                    <div key={item.key} className="flex items-center gap-3">
                        <div className="relative w-12 h-14 shrink-0 overflow-hidden bg-muted">
                            <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                            <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-primary flex items-center justify-center font-mono text-[9px] text-primary-foreground">{item.qty}</span>
                        </div>
                        <div className="flex-1 min-w-0">
                            <p className="font-inter text-xs text-glacial truncate">{item.product.name}</p>
                            <p className="font-mono text-[9px] text-muted-foreground">{item.size}</p>
                        </div>
                        <span className="font-mono text-xs text-primary shrink-0">${item.product.price * item.qty}</span>
                    </div>
                ))}
            </div>
            <div className="border-t border-copper/10 pt-3 space-y-2">
                <div className="flex justify-between font-inter text-xs">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span className="text-glacial">${subtotal}</span>
                </div>
                <div className="flex justify-between font-inter text-xs">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className={shipping === 0 ? 'text-primary' : 'text-glacial'}>{shipping === 0 ? 'FREE' : `$${shipping}`}</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-copper/10">
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">TOTAL</span>
                    <span className="font-mono text-base text-primary font-medium">${subtotal + shipping}</span>
                </div>
            </div>
        </div>
    );
}