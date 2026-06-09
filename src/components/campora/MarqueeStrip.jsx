import { motion } from 'framer-motion';

const WORDS = ['ENDURANCE', '·', 'INTEGRITY', '·', 'SILENCE', '·', 'ALTITUDE', '·'];

function MarqueeTrack({ reverse = false }) {
    const items = [...WORDS, ...WORDS, ...WORDS, ...WORDS];

    return (
        <motion.div
            className="flex items-center gap-0 whitespace-nowrap"
            animate={{ x: reverse ? ['0%', '25%'] : ['0%', '-25%'] }}
            transition={{
                duration: 32,
                ease: 'linear',
                repeat: Infinity,
                repeatType: 'loop',
            }}
        >
            {items.map((word, i) => (
                <span
                    key={i}
                    className={`inline-block ${word === '·'
                            ? 'text-primary text-xl px-6'
                            : 'font-inter font-bold tracking-[0.2em] text-sm md:text-base text-glacial/30 hover:text-glacial/60 transition-colors duration-500 cursor-default px-6'
                        }`}
                >
                    {word}
                </span>
            ))}
        </motion.div>
    );
}

export default function MarqueeStrip() {
    return (
        <div className="relative w-full overflow-hidden py-5 border-y border-copper/20 bg-basalt">
            {/* Fade edges */}
            <div className="absolute left-0 top-0 h-full w-24 bg-gradient-to-r from-basalt to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 h-full w-24 bg-gradient-to-l from-basalt to-transparent z-10 pointer-events-none" />

            <MarqueeTrack />
        </div>
    );
}