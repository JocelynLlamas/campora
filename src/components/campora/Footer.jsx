import AnimatedSection from './AnimatedSection';
import logo from '../../assets/logoOficial.png';

const footerLinks = [
    {
        title: 'Terreno',
        links: ['Montaña', 'Ruta', 'Campamento', 'Expedición', 'Outdoor urbano'],
    },
    {
        title: 'Equipo',
        links: ['Prendas exteriores', 'Calzado', 'Mochilas', 'Capas', 'Accesorios'],
    },
    {
        title: 'CΛmpora',
        links: ['Nuestra historia', 'Sustentabilidad', 'Exploración', 'Comunidad', 'Prensa'],
    },
    {
        title: 'Soporte',
        links: ['Guía de tallas', 'Envíos', 'Devoluciones', 'Garantía', 'Contacto'],
    },
];

export default function Footer() {
    return (
        <footer className="relative bg-basalt border-t border-copper/10 select-none cursor-default">
            <div className="px-6 md:px-[8vw] py-16 md:py-24">
                <AnimatedSection>
                    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 lg:gap-16">
                        {/* Brand Column */}
                        <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-6 lg:mb-0">
                            <div className="flex items-center gap-3 mb-4">
                                <img
                                    src={logo}
                                    alt="Campora"
                                    draggable="false"
                                    className="h-10 w-auto object-contain select-none pointer-events-none"
                                />

                                <span className="font-inter font-semibold text-sm tracking-[0.25em] uppercase text-glacial">
                                    CΛmpora
                                </span>
                            </div>

                            <p className="font-inter font-light text-xs text-muted-foreground leading-relaxed max-w-xs">
                                Equipo outdoor para explorar nuevos caminos
                                y reconectar con la naturaleza.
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
                                                className="font-inter text-sm text-muted-foreground hover:text-glacial transition-colors duration-300 cursor-pointer"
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
                        © 2026 CΛMPORA. TODOS LOS DERECHOS RESERVADOS.
                    </span>

                    {/* <div className="flex items-center gap-6">
                        <a
                            href="#"
                            className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors duration-300 cursor-pointer"
                        >
                            PRIVACIDAD
                        </a>

                        <a
                            href="#"
                            className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors duration-300 cursor-pointer"
                        >
                            TÉRMINOS
                        </a>

                        <a
                            href="#"
                            className="font-mono text-[10px] tracking-widest text-muted-foreground hover:text-glacial transition-colors duration-300 cursor-pointer"
                        >
                            SUSTENTABILIDAD
                        </a>
                    </div> */}
                </div>
            </div>
        </footer>
    );
}