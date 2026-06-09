import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import AnimatedSection from './AnimatedSection';
import CoordinateLabel from './CoordinateLabel';

const categories = [
    { id: 'alpine', label: 'Alpine', count: '24', description: 'Summit-grade equipment for the highest peaks' },
    { id: 'trail', label: 'Trail Running', count: '18', description: 'Ultralight gear engineered for speed on terrain' },
    { id: 'camping', label: 'Base Camp', count: '31', description: 'Shelter, warmth, and survival essentials' },
    { id: 'expedition', label: 'Expedition', count: '12', description: 'Multi-day systems built for the unknown' },
    { id: 'apparel', label: 'Apparel', count: '20', description: 'Technical clothing engineered for performance' },
    { id: 'accessories', label: 'Accessories', count: '15', description: 'Precision tools for every elevation' },
];

export default function CategoryBrowser({ images }) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section id="collections" className="relative py-24 md:py-36 bg-basalt overflow-hidden">
            <div className="px-6 md:px-[8vw]">
                <AnimatedSection>
                    <CoordinateLabel
                        section="SEC_03"
                        coordinates="47.3769° N, 8.5417° E"
                        className="mb-6"
                    />
                    <h2 className="font-inter font-bold text-glacial text-3xl md:text-5xl tracking-tight mb-16">
                        Explore By<br />
                        <span className="text-primary">Terrain</span>
                    </h2>
                </AnimatedSection>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Category List */}
                    <div className="space-y-0">
                        {categories.map((cat, i) => (
                            <AnimatedSection key={cat.id} delay={i * 0.08}>
                                <button
                                    onMouseEnter={() => setActiveIndex(i)}
                                    onClick={() => setActiveIndex(i)}
                                    className={`w-full text-left py-6 border-t border-copper/20 group transition-all duration-300 ${activeIndex === i ? 'border-t-primary/40' : ''
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-6">
                                            <span className={`font-mono text-[10px] tracking-widest transition-colors duration-300 ${activeIndex === i ? 'text-primary' : 'text-muted-foreground'
                                                }`}>
                                                0{i + 1}
                                            </span>
                                            <span className={`font-inter text-xl md:text-2xl font-light tracking-wide transition-colors duration-300 ${activeIndex === i ? 'text-glacial' : 'text-muted-foreground'
                                                }`}>
                                                {cat.label}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                                                {cat.count} ITEMS
                                            </span>
                                            <ArrowRight className={`w-4 h-4 transition-all duration-300 ${activeIndex === i ? 'text-primary translate-x-0 opacity-100' : 'text-muted-foreground -translate-x-2 opacity-0'
                                                }`} />
                                        </div>
                                    </div>
                                    <p className={`mt-2 ml-[3.25rem] font-inter text-xs text-muted-foreground transition-opacity duration-300 ${activeIndex === i ? 'opacity-100' : 'opacity-0'
                                        }`}>
                                        {cat.description}
                                    </p>
                                    {activeIndex === i && (
                                        <div className="ml-[3.25rem] mt-2">
                                            <Link
                                                to={`/catalog/${cat.id}`}
                                                className="font-mono text-[10px] tracking-widest text-primary hover:underline"
                                            >
                                                BROWSE COLLECTION →
                                            </Link>
                                        </div>
                                    )}
                                </button>
                            </AnimatedSection>
                        ))}
                    </div>

                    {/* Category Image */}
                    <div className="relative aspect-[4/3] lg:aspect-auto overflow-hidden">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeIndex}
                                initial={{ opacity: 0, scale: 1.05, filter: 'blur(8px)' }}
                                animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                                exit={{ opacity: 0, scale: 0.98, filter: 'blur(4px)' }}
                                transition={{ duration: 0.6 }}
                                className="absolute inset-0"
                            >
                                <img
                                    src={images[activeIndex % images.length]}
                                    alt={categories[activeIndex].label}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-basalt/60 via-transparent to-transparent" />
                            </motion.div>
                        </AnimatePresence>

                        {/* Floating data */}
                        <div className="absolute bottom-5 left-5 font-mono text-[10px] tracking-widest text-glacial/50">
                            {categories[activeIndex].label.toUpperCase()} // COLLECTION 2026
                        </div>

                        {/* Corner brackets */}
                        <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-copper/30" />
                        <div className="absolute bottom-4 right-4 w-8 h-8 border-r border-b border-copper/30" />
                    </div>
                </div>
            </div>
        </section>
    );
}