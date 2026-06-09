import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CatalogProductCard({ product, index = 0 }) {
    const [hovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: index * 0.08 }}
            className="group"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <Link to={`/product/${product.id}`} className="block">
                {/* Image */}
                <div className="relative aspect-[3/4] overflow-hidden bg-muted">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Tags */}
                    {product.tags?.length > 0 && (
                        <div className="absolute top-4 left-4 flex flex-col gap-2">
                            {product.tags.map(tag => (
                                <span
                                    key={tag}
                                    className={`font-mono text-[9px] tracking-[0.2em] uppercase px-3 py-1.5 ${tag === 'bestseller'
                                            ? 'bg-primary text-primary-foreground'
                                            : 'bg-forest/70 backdrop-blur-sm text-sand/80 border border-copper/30'
                                        }`}
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    )}

                    {/* Hover overlay */}
                    <div className={`absolute inset-0 bg-forest/50 transition-opacity duration-500 ${hovered ? 'opacity-100' : 'opacity-0'}`} />

                    {/* Hover CTA */}
                    <div className={`absolute bottom-4 left-4 right-4 transition-all duration-500 ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
                        <div className="flex items-center justify-between">
                            <div className="font-mono text-[9px] tracking-widest text-sand/80 space-y-1">
                                <div>{product.material}</div>
                                <div>{product.weight}</div>
                            </div>
                            <div className="w-10 h-10 bg-primary flex items-center justify-center">
                                <ArrowUpRight className="w-4 h-4 text-primary-foreground" />
                            </div>
                        </div>
                    </div>

                    {/* Corner brackets */}
                    <div className="absolute top-3 left-3 w-5 h-5 border-l border-t border-copper/20 transition-all duration-500 group-hover:border-primary/50 group-hover:w-7 group-hover:h-7" />
                    <div className="absolute bottom-3 right-3 w-5 h-5 border-r border-b border-copper/20 transition-all duration-500 group-hover:border-primary/50 group-hover:w-7 group-hover:h-7" />
                </div>

                {/* Info */}
                <div className="mt-4 space-y-1.5">
                    <div className="flex items-start justify-between gap-2">
                        <h3 className="font-inter text-sm font-medium text-glacial leading-tight">{product.name}</h3>
                        <span className="font-mono text-sm text-primary font-medium shrink-0">${product.price}</span>
                    </div>
                    <p className="font-mono text-[10px] tracking-widest text-muted-foreground">{product.categoryLabel}</p>
                    <div className="flex items-center gap-2 pt-1">
                        <div className="flex items-center gap-1">
                            <Star className="w-3 h-3 text-primary fill-primary" />
                            <span className="font-mono text-[10px] text-muted-foreground">{product.rating}</span>
                        </div>
                        <span className="font-mono text-[10px] text-muted-foreground">({product.reviewCount})</span>
                    </div>
                </div>
            </Link>
        </motion.div>
    );
}