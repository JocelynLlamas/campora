import { useEffect, useRef } from 'react';

export default function TopographicBg({ className = '', opacity = 0.06 }) {
    const svgRef = useRef(null);

    useEffect(() => {
        // Generate random contour paths
        const svg = svgRef.current;
        if (!svg) return;

        const paths = svg.querySelectorAll('path');
        paths.forEach((path, i) => {
            const length = path.getTotalLength();
            path.style.strokeDasharray = length;
            path.style.strokeDashoffset = length;
            path.style.animation = `topoFlow ${20 + i * 5}s linear infinite`;
        });
    }, []);

    return (
        <svg
            ref={svgRef}
            className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
            style={{ opacity }}
            viewBox="0 0 1200 800"
            preserveAspectRatio="xMidYMid slice"
            fill="none"
        >
            <path d="M-50 200 Q150 150 300 220 T600 180 T900 240 T1250 190" stroke="currentColor" strokeWidth="0.5" className="text-copper" />
            <path d="M-50 300 Q200 250 400 320 T700 280 T1000 340 T1250 290" stroke="currentColor" strokeWidth="0.5" className="text-copper" />
            <path d="M-50 400 Q100 370 250 410 T550 380 T850 430 T1250 390" stroke="currentColor" strokeWidth="0.5" className="text-copper" />
            <path d="M-50 500 Q180 460 350 520 T650 480 T950 540 T1250 490" stroke="currentColor" strokeWidth="0.5" className="text-copper" />
            <path d="M-50 600 Q130 570 280 620 T580 590 T880 640 T1250 600" stroke="currentColor" strokeWidth="0.5" className="text-copper" />
            <path d="M-50 150 Q250 100 450 170 T750 130 T1050 190 T1250 150" stroke="currentColor" strokeWidth="0.3" className="text-copper" />
            <path d="M-50 350 Q170 310 370 370 T670 330 T970 390 T1250 350" stroke="currentColor" strokeWidth="0.3" className="text-copper" />
            <path d="M-50 550 Q220 510 420 570 T720 530 T1020 590 T1250 550" stroke="currentColor" strokeWidth="0.3" className="text-copper" />
            <path d="M-50 700 Q160 670 310 720 T610 690 T910 740 T1250 700" stroke="currentColor" strokeWidth="0.3" className="text-copper" />
        </svg>
    );
}