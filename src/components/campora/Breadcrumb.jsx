import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function Breadcrumb({ crumbs }) {
    return (
        <nav className="flex items-center gap-2 font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
            {crumbs.map((crumb, i) => (
                <span key={i} className="flex items-center gap-2">
                    {i > 0 && <ChevronRight className="w-3 h-3 text-copper/40" />}
                    {crumb.href ? (
                        <Link to={crumb.href} className="hover:text-glacial transition-colors duration-300">
                            {crumb.label}
                        </Link>
                    ) : (
                        <span className="text-primary">{crumb.label}</span>
                    )}
                </span>
            ))}
        </nav>
    );
}