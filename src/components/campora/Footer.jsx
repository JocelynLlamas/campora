import { Mountain } from 'lucide-react';
import AnimatedSection from './AnimatedSection';

const footerLinks = [
    {
        title: 'Terrain',
        links: ['Alpine', 'Trail', 'Base Camp', 'Expedition', 'Urban Outdoor'],
    },
    {
        title: 'Gear',
        links: ['Outerwear', 'Footwear', 'Packs', 'Layering', 'Accessories'],
    },
    {
        title: 'Terra',
        links: ['Our Story', 'Sustainability', 'Field Research', 'Careers', 'Press'],
    },
    {
        title: 'Support',
        links: ['Size Guide', 'Shipping', 'Returns', 'Warranty', 'Contact'],
    },
];

export default function Footer() {
    return (
        <footer className="relative bg-basalt border-t border-copper/10">
            <div className="px-6 md:px-[8vw] py-16 md:py-24">
                <AnimatedSection>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-16">
                        {/* Brand Column */}
                        <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-6 lg:mb-0">
                            <div className="flex items-center gap-2.5 mb-4">
                                <Mountain className="w-5 h-5 text-primary" />
                                <span className="font-inter font-semibold text-sm tracking-[0.25em] uppercase text-glacial">
                                    Campora
                                </span>
                            </div>
                            <p className="font-inter font-light text-xs text-muted-foreground leading-relaxed max-w-xs">
                                Premium outdoor gear for the relentless.
                                Engineered at the intersection of precision and wilderness.
                            </p>
                        </div>

                        {/* Link Columns */}
                        {footerLinks.map((col) => (
                            <div key={col.title}>
                                <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-primary mb-5">
                                    {col.title}
                                </h4>
                                <ul className="space-y-3">
                                    {col.links.map((link) => (
                                        <li key={link}>
                                            <a
                                                href="#"
                                                className="font-inter text-sm text-muted-foreground hover:text-glacial transition-colors duration-300"
                                            >
                                                {link}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </AnimatedSection>

                {/* Bottom Bar */}
                <div className="mt-16 pt-8 border-t border-copper/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <span className="font-mono text-[10px] tracking-widest text-muted-foreground">
                        © 2026 CAMPORA. ALL RIGHTS RESERVED.
                    </span>
                    <div className="flex items-center gap-6">
                        <a href="#" className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors duration-300">
                            PRIVACY
                        </a>
                        <a href="#" className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors duration-300">
                            TERMS
                        </a>
                        <a href="#" className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors duration-300">
                            SUSTAINABILITY
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}