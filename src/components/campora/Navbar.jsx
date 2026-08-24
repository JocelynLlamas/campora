import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ShoppingBag, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../../lib/CartContext';
import logo from "../../assets/logoOficial.png";

const navLinks = [
    { label: 'Collections', href: '/catalog/all' },
    { label: 'Alpine', href: '/catalog/alpine' },
    { label: 'Trail', href: '/catalog/trail' },
    { label: 'Camping', href: '/catalog/camping' },
];

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const { totalItems, setIsDrawerOpen } = useCart();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 60);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
                    ? 'bg-basalt/90 backdrop-blur-xl border-b border-copper/20'
                    : 'bg-transparent'
                    }`}
            >
                <div className="mx-auto px-6 md:px-[8vw]">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        {/* Logo */}
                        <Link
                            to="/"
                            className="flex items-center gap-3 group select-none cursor-pointer"
                        >
                            <img
                                src={logo}
                                alt="Campora"
                                draggable="false"
                                className="h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105 select-none pointer-events-none"
                            />

                            <span className="font-inter font-semibold text-sm tracking-[0.25em] uppercase text-primary select-none pointer-events-none">
                                CΛmpora
                            </span>
                        </Link>

                        {/* Center Nav Links */}
                        <div className="hidden lg:flex items-center gap-10">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.label}
                                    to={link.href}
                                    className="relative font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-glacial transition-colors duration-300 group select-none cursor-pointer"
                                >
                                    {link.label}
                                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-primary transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </div>

                        {/* Right Actions */}
                        <div className="flex items-center gap-5">
                            <button className="hidden md:flex items-center justify-center w-10 h-10 text-muted-foreground hover:text-glacial transition-colors duration-300">
                                <Search className="w-4 h-4" />
                            </button>
                            <button
                                onClick={() => setIsDrawerOpen(true)}
                                className="relative flex items-center justify-center w-10 h-10 text-muted-foreground hover:text-glacial transition-colors duration-300"
                            >
                                <ShoppingBag className="w-4 h-4" />
                                {totalItems > 0 && (
                                    <motion.span
                                        key={totalItems}
                                        initial={{ scale: 1.4 }}
                                        animate={{ scale: 1 }}
                                        className="absolute top-1.5 right-1.5 w-4 h-4 bg-primary rounded-full flex items-center justify-center text-[9px] font-mono font-bold text-primary-foreground"
                                    >
                                        {totalItems}
                                    </motion.span>
                                )}
                            </button>
                            <button
                                onClick={() => setIsOpen(true)}
                                className="lg:hidden flex items-center justify-center w-10 h-10 text-muted-foreground hover:text-glacial transition-colors duration-300"
                            >
                                <Menu className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Overlay Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-[100] bg-forest/95 backdrop-blur-2xl flex flex-col"
                    >
                        <div className="flex items-center justify-between px-6 h-16">
                            <span className="font-inter font-semibold text-sm tracking-[0.25em] uppercase text-sand">
                                CΛmpora
                            </span>
                            <button
                                onClick={() => setIsOpen(false)}
                                className="flex items-center justify-center w-10 h-10 text-sand"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>
                        <div className="flex-1 flex flex-col justify-center px-12 gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div key={link.label} initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.08, duration: 0.5 }}>
                                    <Link
                                        to={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="block text-3xl font-inter font-light tracking-wide text-sand hover:text-primary transition-colors duration-300"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                        <div className="px-12 pb-12 font-mono text-[10px] tracking-widest text-muted-foreground">
                            CAMPORA © 2026
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}