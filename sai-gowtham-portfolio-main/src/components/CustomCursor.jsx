import React, { useEffect, useState, useMemo } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const CustomCursor = () => {
    const [isHovered, setIsHovered] = useState(false);
    const mouseX = useMotionValue(-100);
    const mouseY = useMotionValue(-100);

    // Number of particles in the swarm
    const particleCount = 12;

    useEffect(() => {
        const moveCursor = (e) => {
            mouseX.set(e.clientX);
            mouseY.set(e.clientY);
        };

        const handleHoverStart = () => setIsHovered(true);
        const handleHoverEnd = () => setIsHovered(false);

        window.addEventListener('mousemove', moveCursor);

        const observeClickables = () => {
            const clickables = document.querySelectorAll('a, button, input, textarea, .hover-trigger');
            clickables.forEach(el => {
                el.addEventListener('mouseenter', handleHoverStart);
                el.addEventListener('mouseleave', handleHoverEnd);
            });
        }

        observeClickables();

        const observer = new MutationObserver(observeClickables);
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            observer.disconnect();
        };
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-[100] hidden md:block mix-blend-screen">
            {/* Generate a swarm of particles */}
            {Array.from({ length: particleCount }).map((_, i) => (
                <Particle
                    key={i}
                    mouseX={mouseX}
                    mouseY={mouseY}
                    isHovered={isHovered}
                    index={i}
                />
            ))}
        </div>
    );
};

const Particle = ({ mouseX, mouseY, isHovered, index }) => {
    // Generate random random offsets for "swarming" feel
    // Using useMemo so they are consistent for this particle instance
    const randomOffset = useMemo(() => ({
        x: (Math.random() - 0.5) * 50,
        y: (Math.random() - 0.5) * 50
    }), []);

    // Unique physics for each particle
    const springConfig = {
        damping: 15 + Math.random() * 20, // Random damping for chaotic movement
        stiffness: 50 + Math.random() * 100, // Random stiffness for varying speeds
        mass: 0.5 + Math.random() * 1
    };

    const springX = useSpring(mouseX, springConfig);
    const springY = useSpring(mouseY, springConfig);

    // Apply the offset to the spring position
    const x = useTransform(springX, (latest) => latest + randomOffset.x);
    const y = useTransform(springY, (latest) => latest + randomOffset.y);

    // When hovered, particles converge tightly
    const scale = useTransform(springX, () => isHovered ? 1.5 : 1);

    // Dynamic color between cyan and purple
    const color = index % 2 === 0 ? '#00f3ff' : '#bc13fe';

    return (
        <motion.div
            style={{
                x,
                y,
                scale
            }}
            className="absolute top-0 left-0"
        >
            <div
                className="w-2 h-2 rounded-full opacity-60 blur-[1px]"
                style={{
                    backgroundColor: color,
                    // If hovered, reduce the random offset spread (animate visually via CSS or logic)
                    transform: isHovered ? `translate(${-randomOffset.x * 0.8}px, ${-randomOffset.y * 0.8}px)` : 'none',
                    transition: 'transform 0.3s ease'
                }}
            />
        </motion.div>
    );
};

export default CustomCursor;
