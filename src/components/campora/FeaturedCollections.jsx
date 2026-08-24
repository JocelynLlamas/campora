import { Link } from 'react-router-dom';

import AnimatedSection from './AnimatedSection';

import CoordinateLabel from './CoordinateLabel';

import ProductCard from './ProductCard';

import TopographicBg from './TopographicBg';

const products = [
    {
        id: 'p001',
        name: 'Chamarra Summit Pro',
        category: 'ALPINO // EXTERIOR',
        price: '489',
        material: 'GORE-TEX PRO 3L',
        weight: '380g',
        tempRating: 'HASTA -25°C',
    },
    {
        id: 'p002',
        name: 'Bota Ridgeline Trail',
        category: 'TREKKING // CALZADO',
        price: '329',
        material: 'VIBRAM MEGAGRIP',
        weight: '680g',
        tempRating: 'HASTA -15°C',
    },
    {
        id: 'p003',
        name: 'Mochila Expedición 65L',
        category: 'ALPINO // CARGA',
        price: '399',
        material: 'DYNEEMA COMPOSITE',
        weight: '1,240g',
        tempRating: 'TODO CLIMA',
    },
    {
        id: 'p004',
        name: 'Primera Capa Merino',
        category: 'BASE // CAPAS',
        price: '149',
        material: 'MERINO 200GSM',
        weight: '180g',
        tempRating: 'HASTA -30°C',
    },
];

export default function FeaturedCollections({ images }) {
    const productsWithImages = products.map((p, i) => ({
        ...p,
        image: images[i % images.length],
    }));

    return (
        <section
            id="products"
            className="relative py-24 md:py-36 px-6 md:px-[8vw] bg-basalt overflow-hidden select-none cursor-default"
        >
            <TopographicBg opacity={0.03} />

            <div className="relative z-10">
                <AnimatedSection>
                    <CoordinateLabel
                        section="SEC_02"
                        coordinates="21.9243° N, 99.3937° W"
                        className="mb-6"
                    />

                    <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                        <div>
                            <h2 className="font-inter font-bold text-glacial text-3xl md:text-5xl tracking-tight leading-tight">
                                Equipo para<br />
                                <span className="text-primary">explorar</span>
                            </h2>
                        </div>

                        <p className="max-w-sm font-inter font-light text-sm text-muted-foreground leading-relaxed">
                            Piezas seleccionadas para acompañarte en la ruta, el campamento
                            y esos momentos donde la naturaleza vuelve a sentirse cerca.
                        </p>
                    </div>
                </AnimatedSection>

                {/* Product Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                    {productsWithImages.map((product, i) => (
                        <ProductCard key={product.name} product={product} index={i} />
                    ))}
                </div>

                {/* View All */}
                <AnimatedSection delay={0.3}>
                    <div className="mt-16 flex justify-center">
                        <Link
                            to="/catalog/all"
                            className="group inline-flex items-center gap-4 font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-glacial transition-colors duration-300 cursor-pointer"
                        >
                            <span className="w-12 h-px bg-copper group-hover:bg-primary group-hover:w-16 transition-all duration-300" />
                            Ver todo el equipo
                            <span className="w-12 h-px bg-copper group-hover:bg-primary group-hover:w-16 transition-all duration-300" />
                        </Link>
                    </div>
                </AnimatedSection>
            </div>
        </section>
    );
}