import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import AnimatedSection from './AnimatedSection';
import CoordinateLabel from './CoordinateLabel';

export default function AdventureStory({ campImage, lakeImage }) {
    const sectionRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const y1 = useTransform(scrollYProgress, [0, 1], [80, -80]);
    const y2 = useTransform(scrollYProgress, [0, 1], [40, -40]);

    return (
        <section id="story" ref={sectionRef} className="relative py-24 md:py-36 bg-basalt overflow-hidden">

            <div className="px-6 md:px-[8vw]">
                <AnimatedSection>
                    <CoordinateLabel
                        section="SEC_04"
                        coordinates="64.1466° N, -21.9426° W"
                        className="mb-6"
                    />
                </AnimatedSection>

                {/* Split Story Layout */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                    {/* Text Column */}
                    <div className="lg:col-span-5 order-2 lg:order-1">
                        <AnimatedSection>
                            <span className="font-mono text-[10px] tracking-[0.3em] text-primary uppercase">
                                Route // 2026 Expedition Series
                            </span>
                            <h2 className="mt-4 font-inter font-bold text-glacial text-3xl md:text-4xl xl:text-5xl tracking-tight leading-[1.1]">
                                The Cartography of<br />
                                <span className="text-primary">the Human Spirit</span>
                            </h2>
                            <p className="mt-6 font-inter font-light text-base text-muted-foreground leading-[1.7]">
                                Every route carved into the earth tells a story of those who walked before.
                                We don't just make gear — we build the bridge between aspiration and altitude,
                                between the known world and the uncharted ridgeline.
                            </p>
                            <p className="mt-4 font-inter font-light text-base text-muted-foreground leading-[1.7]">
                                Our 2026 Expedition Series was born from 18 months of field research across
                                the Karakoram, Patagonia, and the Arctic Circle.
                            </p>
                            <div className="mt-8 flex items-center gap-8">
                                <div>
                                    <span className="block font-inter font-bold text-2xl text-glacial">14</span>
                                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">ENVIRONMENTS</span>
                                </div>
                                <div className="w-px h-10 bg-copper/30" />
                                <div>
                                    <span className="block font-inter font-bold text-2xl text-glacial">-40°C</span>
                                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">MIN TESTED</span>
                                </div>
                                <div className="w-px h-10 bg-copper/30" />
                                <div>
                                    <span className="block font-inter font-bold text-2xl text-glacial">8,200m</span>
                                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">MAX ALTITUDE</span>
                                </div>
                            </div>
                            <a
                                href="#"
                                className="inline-flex items-center gap-3 mt-10 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300"
                            >
                                Explore Route
                            </a>
                        </AnimatedSection>
                    </div>

                    {/* Image Column */}
                    <div className="lg:col-span-7 order-1 lg:order-2 relative">
                        <AnimatedSection>
                            <div className="relative">
                                <motion.div style={{ y: y1 }} className="relative z-10">
                                    <img
                                        src={campImage}
                                        alt="Expedition camp at twilight"
                                        className="w-full aspect-[16/10] object-cover"
                                    />
                                    <div className="absolute top-4 left-4 w-6 h-6 border-l border-t border-copper/40" />
                                    <div className="absolute bottom-4 right-4 w-6 h-6 border-r border-b border-copper/40" />
                                </motion.div>

                                <motion.div style={{ y: y2 }} className="relative -mt-16 md:-mt-24 ml-[15%] w-[65%] z-20">
                                    <img
                                        src={lakeImage}
                                        alt="Glacial lake reflection"
                                        className="w-full aspect-[16/9] object-cover"
                                    />
                                    <div className="absolute bottom-3 left-3 font-mono text-[9px] tracking-widest text-glacial/40">
                                        BASECAMP // 4,200M
                                    </div>
                                </motion.div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    );
}