import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import CoordinateLabel from './CoordinateLabel';
import TopographicBg from './TopographicBg';

const testimonials = [
    {
        quote: "The Summit Hardshell survived three days of continuous sleet at 6,400 meters. Nothing else I've tested comes close to this level of protection.",
        author: 'Kira Johansson',
        role: 'Alpine Guide // Chamonix',
        metric: '340+ SUMMITS',
    },
    {
        quote: "Campora's expedition packs distribute weight like nothing else on the market. 18 hours on the trail and zero pressure points.",
        author: 'Marcus Ortega',
        role: 'Expedition Leader // Patagonia',
        metric: '12,000KM TREKKED',
    },
    {
        quote: "I've worn the Ridgeline boots across volcanic terrain in Iceland and frozen scree in Norway. They adapt to everything.",
        author: 'Astrid Chen',
        role: 'Trail Runner // Oslo',
        metric: '200+ RACES',
    },
];

export default function TestimonialSection() {
    const [active, setActive] = useState(0);

    const next = () => setActive((prev) => (prev + 1) % testimonials.length);
    const prev = () => setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

    return (
        <section id="community" className="relative py-24 md:py-36 bg-basalt overflow-hidden">
            <TopographicBg opacity={0.03} />

            <div className="relative z-10 px-6 md:px-[8vw]">
                <AnimatedSection>
                    <CoordinateLabel
                        section="SEC_05"
                        coordinates="60.3913° N, 5.3221° E"
                        className="mb-6"
                    />
                    <h2 className="font-inter font-bold text-glacial text-3xl md:text-5xl tracking-tight mb-16">
                        Field <span className="text-primary">Reports</span>
                    </h2>
                </AnimatedSection>

                <div className="max-w-4xl mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={active}
                            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -20, filter: 'blur(6px)' }}
                            transition={{ duration: 0.5 }}
                            className="relative"
                        >
                            <Quote className="w-8 h-8 text-primary/20 mb-6" />
                            <blockquote className="font-inter font-light text-xl md:text-3xl text-glacial leading-relaxed tracking-tight">
                                "{testimonials[active].quote}"
                            </blockquote>
                            <div className="mt-8 flex items-center gap-6">
                                <div>
                                    <p className="font-inter font-medium text-sm text-glacial">
                                        {testimonials[active].author}
                                    </p>
                                    <p className="font-mono text-[10px] tracking-widest text-muted-foreground mt-1">
                                        {testimonials[active].role}
                                    </p>
                                </div>
                                <div className="w-px h-8 bg-copper/30" />
                                <span className="font-mono text-[10px] tracking-widest text-primary">
                                    {testimonials[active].metric}
                                </span>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Controls */}
                    <div className="mt-12 flex items-center gap-4">
                        <button
                            onClick={prev}
                            className="w-10 h-10 border border-copper/30 flex items-center justify-center text-muted-foreground hover:text-glacial hover:border-glacial/30 transition-all duration-300"
                        >
                            <ChevronLeft className="w-4 h-4" />
                        </button>
                        <div className="flex items-center gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActive(i)}
                                    className={`h-px transition-all duration-300 ${i === active ? 'w-8 bg-primary' : 'w-4 bg-copper/40'
                                        }`}
                                />
                            ))}
                        </div>
                        <button
                            onClick={next}
                            className="w-10 h-10 border border-copper/30 flex items-center justify-center text-muted-foreground hover:text-glacial hover:border-glacial/30 transition-all duration-300"
                        >
                            <ChevronRight className="w-4 h-4" />
                        </button>
                        <span className="ml-auto font-mono text-[10px] tracking-widest text-muted-foreground">
                            0{active + 1} / 0{testimonials.length}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
}