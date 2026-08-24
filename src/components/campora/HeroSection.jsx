import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Play } from 'lucide-react';
import TopographicBg from './TopographicBg';
import CoordinateLabel from './CoordinateLabel';
import audio from '../../assets/audio/audio1.mp3';

export default function HeroSection({ heroImage }) {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const containerRef = useRef(null);
    const [userCoordinates, setUserCoordinates] = useState(null);
    const audioRef = useRef(null);
    const hasGeolocation =
        typeof navigator !== "undefined" && "geolocation" in navigator;
    const [userLocationData, setUserLocationData] = useState({
        altitude: null,
        temperature: null,
        windSpeed: null,
        isLoading: hasGeolocation,
    });

    const [isSoundPlaying, setIsSoundPlaying] = useState(false);

    const toggleNatureSound = async () => {
        if (!audioRef.current) return;

        audioRef.current.volume = 0.25;

        if (isSoundPlaying) {
            audioRef.current.pause();
            setIsSoundPlaying(false);
            return;
        }

        try {
            await audioRef.current.play();
            setIsSoundPlaying(true);
        } catch (error) {
            console.log("Audio blocked:", error);
        }
    };

    useEffect(() => {
        const tryAutoplay = async () => {
            if (!audioRef.current) return;

            audioRef.current.volume = 0.25;

            try {
                await audioRef.current.play();
                setIsSoundPlaying(true);
            } catch (error) {
                console.log("Autoplay blocked. User interaction needed.", error);
                setIsSoundPlaying(false);
            }
        };

        tryAutoplay();
    }, []);

    useEffect(() => {
        if (!navigator.geolocation) {
            console.log("Geolocation is not supported by this browser.");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;

                setUserCoordinates({
                    latitude,
                    longitude,
                });
            },
            (error) => {
                console.error("Error getting location:", error);
            }
        );
    }, []);

    useEffect(() => {
        if (!navigator.geolocation) {
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude, altitude } = position.coords;

                try {
                    const response = await fetch(
                        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,wind_speed_10m&timezone=auto`
                    );

                    const data = await response.json();

                    setUserLocationData({
                        altitude: altitude ?? data.elevation ?? null,
                        temperature: data.current?.temperature_2m ?? null,
                        windSpeed: data.current?.wind_speed_10m ?? null,
                        isLoading: false,
                    });
                } catch (error) {
                    console.error("Error getting weather data:", error);

                    setUserLocationData({
                        altitude: altitude ?? null,
                        temperature: null,
                        windSpeed: null,
                        isLoading: false,
                    });
                }
            },
            (error) => {
                console.error("Error getting location:", error);

                setUserLocationData({
                    altitude: null,
                    temperature: null,
                    windSpeed: null,
                    isLoading: false,
                });
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 0,
            }
        );
    }, []);

    useEffect(() => {
        const handleMouseMove = (e) => {
            if (!containerRef.current) return;
            const rect = containerRef.current.getBoundingClientRect();
            setMousePos({
                x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
                y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
            });
        };
        const el = containerRef.current;
        if (el) el.addEventListener('mousemove', handleMouseMove);
        return () => { if (el) el.removeEventListener('mousemove', handleMouseMove); };
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative h-screen min-h-[700px] overflow-hidden bg-forest select-none cursor-default"
        >
            <audio ref={audioRef} src={audio} preload="auto" loop />

            <button
                type="button"
                onClick={toggleNatureSound}
                className="fixed bottom-6 right-6 z-50 rounded-full bg-sand/20 backdrop-blur-md px-4 py-2 text-sand text-xs font-mono tracking-widest cursor-pointer"
            >
                {isSoundPlaying ? "SONIDO OFF" : "SONIDO ON"}
            </button>
            {/* Background Image with Parallax */}
            <motion.div
                className="absolute inset-0"
                style={{
                    transform: `translate(${mousePos.x * -8}px, ${mousePos.y * -8}px) scale(1.05)`,
                    transition: 'transform 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                }}
            >
                <img
                    src={heroImage}
                    alt="Mountain ridge at blue hour"
                    className="w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-forest/25 via-forest/10 to-forest/50" />
                <div className="absolute inset-0 bg-gradient-to-r from-forest/20 via-transparent to-transparent" />
            </motion.div>

            {/* Topographic Lines */}
            <TopographicBg opacity={0.04} />

            {/* Content */}
            <div className="relative z-10 h-full flex flex-col justify-end px-6 md:px-[8vw] pb-16 md:pb-24">
                <CoordinateLabel
                    section="LOCACIÓN_ACTUAL"
                    coordinates={
                        userCoordinates
                            ? `${Math.abs(userCoordinates.latitude).toFixed(4)}° ${userCoordinates.latitude >= 0 ? "N" : "S"
                            }, ${Math.abs(userCoordinates.longitude).toFixed(4)}° ${userCoordinates.longitude >= 0 ? "E" : "W"
                            }`
                            : "Detecting coordinates..."
                    }
                    className="mb-6"
                />

                {/* Headline */}
                <div className="max-w-4xl">
                    <motion.div
                        initial={{ opacity: 0, y: 50, filter: 'blur(12px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        transition={{ duration: 1, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    >
                        <h1 className="font-inter font-bold text-sand leading-[0.9] tracking-tight">
                            <span className="block text-[clamp(2.5rem,8vw,7rem)]">EXPLORA</span>
                            <span className="block text-[clamp(2.5rem,8vw,7rem)]">
                                CONÉCTATE{' '}
                                <span className="text-primary">VIVE</span>
                            </span>
                        </h1>
                    </motion.div>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        className="mt-6 md:mt-8 max-w-lg text-base md:text-lg font-inter font-light text-sand/80 leading-relaxed"
                    >
                        Equipo outdoor pensado para acompañarte en cada ruta, cada pausa y cada momento bajo el cielo abierto.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 1 }}
                        className="mt-8 md:mt-10 flex flex-wrap items-center gap-4"
                    >
                        <button
                            type="button"
                            onClick={() => {
                                document.getElementById("products")?.scrollIntoView({
                                    behavior: "smooth",
                                    block: "start",
                                });
                            }}
                            className="group relative inline-flex items-center gap-3 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
                        >
                            Explorar Equipo
                            <ArrowDown className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                        </button>
                        {/* <button className="group inline-flex items-center gap-3 border border-sand/40 hover:border-sand/40 text-sand/80 hover:text-sand px-8 py-4 font-mono text-[11px] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer">
                            <Play className="w-3.5 h-3.5" />
                            Ver Historia
                        </button> */}
                    </motion.div>
                </div>

                {/* Bottom Data Strip */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1.3 }}
                    className="hidden md:flex items-center gap-12 mt-16 font-mono text-[10px] tracking-widest text-muted-foreground"
                >
                    <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-sand" />
                        <span className="text-sand">
                            ALT.{" "}
                            {userLocationData.isLoading
                                ? "..."
                                : userLocationData.altitude !== null
                                    ? `${Math.round(userLocationData.altitude)}M`
                                    : "N/A"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-sand" />
                        <span className="text-sand">
                            TEMP.{" "}
                            {userLocationData.isLoading
                                ? "..."
                                : userLocationData.temperature !== null
                                    ? `${Math.round(userLocationData.temperature)}°C`
                                    : "N/A"}
                        </span>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-sand" />
                        <span className="text-sand">
                            WIND.{" "}
                            {userLocationData.isLoading
                                ? "..."
                                : userLocationData.windSpeed !== null
                                    ? `${Math.round(userLocationData.windSpeed)}KM/H`
                                    : "N/A"}
                        </span>
                    </div>

                    <div className="ml-auto text-sand">DESLIZA PARA EXPLORAR ↓</div>
                </motion.div>
            </div>
        </section>
    );
}