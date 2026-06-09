import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function ParallaxBanner({ image, title, subtitle }) {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start end', 'end start'],
    });
    const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

    return (
        <section ref={ref} className="relative h-[60vh] md:h-[70vh] overflow-hidden">
            <motion.div className="absolute inset-0" style={{ y }}>
                <img
                    src={image}
                    alt={title}
                    className="w-full h-[130%] object-cover"
                />
                <div className="absolute inset-0 bg-forest/55" />
            </motion.div>

            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="font-inter font-bold text-sand text-4xl md:text-6xl xl:text-7xl tracking-tight leading-none"
                >
                    {title}
                </motion.h2>
                {subtitle && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="mt-4 font-mono text-[11px] tracking-[0.3em] text-sand/60 uppercase"
                    >
                        {subtitle}
                    </motion.p>
                )}
            </div>
        </section>
    );
}