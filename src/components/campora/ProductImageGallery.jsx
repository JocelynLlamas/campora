import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function ProductImageGallery({ images, productName }) {
    const [active, setActive] = useState(0);

    const prev = () => setActive((a) => (a - 1 + images.length) % images.length);
    const next = () => setActive((a) => (a + 1) % images.length);

    return (
        <div className="space-y-4">
            {/* Main image */}
            <div className="relative aspect-[4/5] overflow-hidden bg-muted group">
                <AnimatePresence mode="wait">
                    <motion.img
                        key={active}
                        src={images[active]}
                        alt={`${productName} - view ${active + 1}`}
                        initial={{ opacity: 0, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, filter: 'blur(4px)' }}
                        transition={{ duration: 0.45 }}
                        className="w-full h-full object-cover"
                    />
                </AnimatePresence>

                {/* Corner brackets */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-copper/20 pointer-events-none" />
                <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-copper/20 pointer-events-none" />

                {/* Nav arrows */}
                {images.length > 1 && (
                    <>
                        <button
                            onClick={prev}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-basalt/60 backdrop-blur-sm flex items-center justify-center text-glacial hover:bg-basalt/80 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <button
                            onClick={next}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-basalt/60 backdrop-blur-sm flex items-center justify-center text-glacial hover:bg-basalt/80 transition-colors duration-200 opacity-0 group-hover:opacity-100"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                    </>
                )}

                {/* Counter */}
                <div className="absolute bottom-4 left-4 font-mono text-[10px] tracking-widest text-glacial/40">
                    0{active + 1} / 0{images.length}
                </div>
            </div>

            {/* Thumbnails */}
            <div className="flex gap-3">
                {images.map((img, i) => (
                    <button
                        key={i}
                        onClick={() => setActive(i)}
                        className={`relative aspect-square w-16 shrink-0 overflow-hidden transition-all duration-300 ${active === i ? 'ring-1 ring-primary' : 'opacity-50 hover:opacity-80'
                            }`}
                    >
                        <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                ))}
            </div>
        </div>
    );
}