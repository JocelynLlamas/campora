export default function CoordinateLabel({ section, coordinates, className = '' }) {
    return (
        <div className={`flex items-center gap-3 font-mono text-[11px] tracking-widest text-muted-foreground uppercase ${className}`}>
            <span className="text-sand">{section}</span>
            <span className="w-8 h-px bg-sand" />
            <span className="text-sand">{coordinates}</span>
        </div>
    );
}