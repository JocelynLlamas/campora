// import { useState } from 'react';
// import { motion } from 'framer-motion';
// import { ArrowRight, Check } from 'lucide-react';
import AnimatedSection from './AnimatedSection';
import CoordinateLabel from './CoordinateLabel';
import TopographicBg from './TopographicBg';

export default function NewsletterSection() {
    // const [email, setEmail] = useState('');
    // const [submitted, setSubmitted] = useState(false);

    // const handleSubmit = (e) => {
    //     e.preventDefault();
    //     if (email) setSubmitted(true);
    // };

    return (
        <section className="relative py-24 md:py-36 bg-basalt overflow-hidden select-none cursor-default">
            <TopographicBg opacity={0.04} />

            <div className="relative z-10 px-6 md:px-[8vw]">
                <div className="max-w-2xl mx-auto text-center">
                    <AnimatedSection>
                        <CoordinateLabel
                            section="SEC_06"
                            coordinates="SEÑAL // SUSCRÍBETE"
                            className="justify-center mb-6"
                        />

                        <h2 className="font-inter font-bold text-glacial text-3xl md:text-5xl tracking-tight">
                            Únete a la <span className="text-primary">expedición</span>
                        </h2>

                        <p className="mt-4 font-inter font-light text-base text-muted-foreground leading-relaxed max-w-md mx-auto">
                            Historias de ruta, nuevos productos y consejos para tus próximas salidas.
                            Directo a tu campamento.
                        </p>
                    </AnimatedSection>

                    {/* <AnimatedSection delay={0.2}>
                        <form onSubmit={handleSubmit} className="mt-10 relative">
                            {!submitted ? (
                                <div className="flex flex-col sm:flex-row items-stretch gap-3">
                                    <div className="flex-1 relative">
                                        <input
                                            type="email"
                                            value={email}
                                            onChange={(e) => setEmail(e.target.value)}
                                            placeholder="your@email.com"
                                            className="w-full bg-transparent border border-copper/30 text-glacial font-mono text-sm tracking-wider px-5 py-4 placeholder:text-muted-foreground focus:outline-none focus:border-primary/60 transition-colors duration-300 select-text cursor-text"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="group flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300"
                                    >
                                        Signal
                                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                                    </button>
                                </div>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="flex items-center justify-center gap-3 py-4 border border-copper/20"
                                >
                                    <Check className="w-4 h-4 text-primary" />
                                    <span className="font-mono text-sm tracking-wider text-glacial">
                                        Signal received. Welcome to the expedition.
                                    </span>
                                </motion.div>
                            )}
                        </form>
                        <p className="mt-4 font-mono text-[10px] tracking-widest text-muted-foreground">
                            NO SPAM. UNSUBSCRIBE ANYTIME. DISPATCHED MONTHLY.
                        </p>
                    </AnimatedSection> */}
                </div>
            </div>
        </section>
    );
}