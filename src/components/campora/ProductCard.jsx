import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ProductCard({ product, index = 0 }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7, delay: index * 0.1 }}
            className="group relative"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            {/* Image Container */}
            <Link to={product.id ? `/product/${product.id}` : '#'} className="block relative aspect-[3/4] overflow-hidden bg-muted">
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                {/* Overlay on hover */}
                <div className={`absolute inset-0 bg-basalt/40 transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />

                {/* Tech specs overlay */}
                <div className={`absolute inset-0 p-5 flex flex-col justify-between transition-opacity duration-500 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
                    <div className="flex justify-between">
                        <span className="font-mono text-[10px] tracking-widest text-glacial/60">{product.material}</span>
                        <span className="font-mono text-[10px] tracking-widest text-glacial/60">{product.weight}</span>
                    </div>
                    <div className="flex justify-between items-end">
                        <span className="font-mono text-[10px] tracking-widest text-glacial/60">{product.tempRating}</span>
                        <button className="w-10 h-10 bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors duration-300">
                            <ArrowUpRight className="w-4 h-4 text-primary-foreground" />
                        </button>
                    </div>
                </div>

                {/* L-bracket corners */}
                <div className="absolute top-3 left-3 w-5 h-5 border-l border-t border-copper/30 transition-all duration-500 group-hover:border-primary/60 group-hover:w-7 group-hover:h-7" />
                <div className="absolute bottom-3 right-3 w-5 h-5 border-r border-b border-copper/30 transition-all duration-500 group-hover:border-primary/60 group-hover:w-7 group-hover:h-7" />
            </Link>

            {/* Product Info */}
            <div className="mt-4 space-y-2">
                <div className="flex items-start justify-between">
                    <div>
                        <h3 className="font-inter text-sm font-medium text-glacial tracking-wide">
                            {product.name}
                        </h3>
                        <p className="font-mono text-[10px] tracking-widest text-muted-foreground mt-1">
                            {product.category}
                        </p>
                    </div>
                    <span className="font-mono text-sm text-primary font-medium">
                        ${product.price}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}