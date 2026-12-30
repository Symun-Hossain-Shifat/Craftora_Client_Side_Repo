"use client";

import { useState, useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import banner1 from "../Assets/Banner1.jpg";
import banner2 from "../Assets/Banner2.jpg";
import banner3 from "../Assets/Banner3.jpg";
import banner4 from "../Assets/Banner4.jpg";
import banner5 from "../Assets/Banner5.jpg";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61596342392834";
const SLIDE_DURATION = 3000; // 3 seconds per slide
const SWIPE_DISTANCE = 50; // minimum horizontal swipe in px

// Put banner-2.jpg to banner-5.jpg in /public/banners/ (about 1600x700, landscape).
const SLIDES = [
    
    {
        id: "order",
        src: banner1,
        alt: "Craftora jute products",
        title: "Turning Natural Fibers Into Beautiful Creations",
        text: "Follow us on Facebook For more Information.",
        gradient: "from-yellow-900 to-amber-600",
    },
    {
        id: "bags",
        src: banner4 ,
        alt: "Handmade jute bags by Craftora",
        title: "Handmade Jute Bags",
        text: "Stylish, strong and made from natural fibers.",
        gradient: "from-amber-900 to-amber-700",
    },
    {
        id: "baskets",
        src: banner2 ,
        alt: "Eco-friendly jute baskets",
        title: "Eco-Friendly Baskets",
        text: "Sustainable storage that looks beautiful at home.",
        gradient: "from-amber-800 to-yellow-700",
    },
    {
        id: "decor",
        src: banner3,
        alt: "Jute home decor",
        title: "Jute Home Decor",
        text: "Add a warm, natural touch to every room.",
        gradient: "from-stone-800 to-amber-700",
    },
    {
        id: "gifts",
        src: banner5,
        alt: "Unique handmade jute gifts",
        title: "Unique Handmade Gifts",
        text: "One-of-a-kind creations made with love.",
        gradient: "from-amber-950 to-amber-700",
    }
];

// Tracks the user's "reduce motion" system setting
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(callback) {
    const media = window.matchMedia(MOTION_QUERY);
    media.addEventListener("change", callback);
    return () => media.removeEventListener("change", callback);
}

const getMotionSnapshot = () => window.matchMedia(MOTION_QUERY).matches;
const getServerSnapshot = () => false;

const FOCUS_RING =
    "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300";

const CONTROL = `flex items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition hover:bg-black/60 ${FOCUS_RING}`;

function Icon({ path }) {
    return (
        <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d={path} />
        </svg>
    );
}

export default function Banner() {
    const [current, setCurrent] = useState(0);
    const [hovered, setHovered] = useState(false);
    const [focused, setFocused] = useState(false);
    const [stopped, setStopped] = useState(false);
    const touchStart = useRef(null);
    const reducedMotion = useSyncExternalStore(subscribeToMotion, getMotionSnapshot, getServerSnapshot);

    const playing = !stopped && !hovered && !focused && !reducedMotion;

    // Auto-advance and loop. The timer restarts after every slide change.
    useEffect(() => {
        if (!playing) return;
        const id = setTimeout(() => {
            setCurrent((prev) => (prev + 1) % SLIDES.length);
        }, SLIDE_DURATION);
        return () => clearTimeout(id);
    }, [current, playing]);

    const goTo = (index) => setCurrent((index + SLIDES.length) % SLIDES.length);

    const handleKeyDown = (e) => {
        if (e.key === "ArrowLeft") goTo(current - 1);
        if (e.key === "ArrowRight") goTo(current + 1);
    };

    const handleTouchStart = (e) => {
        const { clientX, clientY } = e.touches[0];
        touchStart.current = { x: clientX, y: clientY };
    };

    const handleTouchEnd = (e) => {
        if (!touchStart.current) return;
        const dx = e.changedTouches[0].clientX - touchStart.current.x;
        const dy = e.changedTouches[0].clientY - touchStart.current.y;
        touchStart.current = null;

        // Ignore taps and vertical scrolling
        if (Math.abs(dx) < SWIPE_DISTANCE || Math.abs(dx) < Math.abs(dy)) return;
        goTo(dx < 0 ? current + 1 : current - 1);
    };

    return (
        <section
            className="relative w-full touch-pan-y overflow-hidden bg-amber-950"
            aria-roledescription="carousel"
            aria-label="Craftora featured products"
            // Pause on mouse hover only, so a tap on phones doesn't freeze the slider
            onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
            onPointerLeave={(e) => e.pointerType === "mouse" && setHovered(false)}
            // Pause while a keyboard user is inside the carousel
            onFocus={(e) => e.target.matches(":focus-visible") && setFocused(true)}
            onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setFocused(false)}
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="relative h-[300px] sm:h-[360px] md:h-[440px] lg:h-[540px]">
                <div aria-live={playing ? "off" : "polite"}>
                    {SLIDES.map((slide, i) => {
                        const active = i === current;

                        return (
                            <div
                                key={slide.id}
                                role="group"
                                aria-roledescription="slide"
                                aria-label={`${i + 1} of ${SLIDES.length}`}
                                // Hidden slides can't be clicked, tabbed to or read aloud
                                inert={!active}
                                className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} transition-opacity duration-700 ease-in-out motion-reduce:transition-none ${active ? "opacity-100" : "opacity-0"}`}
                            >
                                <Image
                                    src={slide.src}
                                    alt={slide.alt}
                                    fill
                                    loading={i === 0 ? "eager" : "lazy"}
                                    fetchPriority={i === 0 ? "high" : "auto"}
                                    sizes="100vw"
                                    className="object-cover"
                                />

                                {/* Dark overlay so text is readable on any photo */}
                                <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/10" />

                                <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 pb-8 sm:px-16 lg:px-20">
                                    <div className="max-w-xl text-white">
                                        <p className="mb-2 text-xs font-semibold text-amber-300 sm:text-sm">
                                            Craftora Handmade Jute Creations
                                        </p>
                                        <h2 className="text-balance text-2xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
                                            {slide.title}
                                        </h2>
                                        <p className="mt-2 text-sm text-amber-50/90 sm:mt-3 sm:text-base lg:text-lg">
                                            {slide.text}
                                        </p>
                                        <div className="mt-4 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
                                            <Link
                                                href="#products"
                                                className={`rounded-full bg-amber-50 px-5 py-2.5 text-xs font-semibold text-amber-950 transition hover:bg-amber-200 sm:px-6 sm:py-3 sm:text-sm ${FOCUS_RING}`}
                                            >
                                                Shop Now
                                            </Link>
                                            <a
                                                href={FACEBOOK_URL}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className={`rounded-full border border-amber-50/70 px-5 py-2.5 text-xs font-semibold text-amber-50 transition hover:bg-amber-50/15 sm:px-6 sm:py-3 sm:text-sm ${FOCUS_RING}`}
                                            >
                                                Follow on Facebook
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Arrows (phones use swipe instead) */}
                <button
                    type="button"
                    onClick={() => goTo(current - 1)}
                    aria-label="Previous slide"
                    className={`absolute left-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 sm:flex ${CONTROL}`}
                >
                    <Icon path="m15 18-6-6 6-6" />
                </button>
                <button
                    type="button"
                    onClick={() => goTo(current + 1)}
                    aria-label="Next slide"
                    className={`absolute right-3 top-1/2 hidden h-10 w-10 -translate-y-1/2 sm:flex ${CONTROL}`}
                >
                    <Icon path="m9 18 6-6-6-6" />
                </button>

                {/* Dots */}
                <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center sm:bottom-4">
                    {SLIDES.map((slide, i) => (
                        <button
                            key={slide.id}
                            type="button"
                            onClick={() => goTo(i)}
                            aria-label={`Go to slide ${i + 1}`}
                            aria-current={i === current ? "true" : undefined}
                            className={`group flex h-8 items-center px-1 ${FOCUS_RING}`}
                        >
                            <span
                                className={`block h-2 rounded-full transition-all duration-300 ${i === current ? "w-6 bg-amber-50" : "w-2 bg-amber-50/50 group-hover:bg-amber-50/80"}`}
                            />
                        </button>
                    ))}
                </div>

                {/* Pause / play */}
                {!reducedMotion && (
                    <button
                        type="button"
                        onClick={() => setStopped((value) => !value)}
                        aria-label={stopped ? "Start slideshow" : "Pause slideshow"}
                        className={`absolute bottom-2 right-3 h-8 w-8 sm:bottom-4 ${CONTROL}`}
                    >
                        <Icon path={stopped ? "M7 5l12 7-12 7z" : "M9 5v14M15 5v14"} />
                    </button>
                )}
            </div>
        </section>
    );
}