import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue, useMotionTemplate } from 'framer-motion';
import { ArrowRight, Download } from 'lucide-react';

const Hero = () => {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end start"]
    });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const handleMouseMove = (e) => {
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        mouseX.set(clientX / innerWidth);
        mouseY.set(clientY / innerHeight);
    };

    // Parallax for background layers
    const x = useTransform(mouseX, [0, 1], [-20, 20]);
    const y = useTransform(mouseY, [0, 1], [-20, 20]);

    // Opposite movement for depth
    const xBg = useTransform(mouseX, [0, 1], [20, -20]);
    const yBg = useTransform(mouseY, [0, 1], [20, -20]);

    const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
    const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

    return (
        <section
            id="home"
            ref={ref}
            onMouseMove={handleMouseMove}
            className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16"
        >
            {/* Background Parallax Layer - Using img1 as abstract background */}
            <motion.div
                style={{ x: xBg, y: yBg }}
                className="absolute inset-0 z-0 opacity-20"
            >
                <div className="absolute inset-0 bg-gradient-to-b from-dark-bg via-transparent to-dark-bg z-10" />
                <img
                    src="/assets/img1.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
            </motion.div>

            {/* Grid Overlay */}
            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 z-0 mix-blend-overlay"></div>

            <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">

                {/* Text Content */}
                <motion.div
                    style={{ opacity, scale }}
                    initial={{ x: -100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-6"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="inline-block px-4 py-2 rounded-full border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan mb-4"
                    >
                        Future of AI & Web Tech
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl font-bold font-outfit leading-tight">
                        Hi, I'm <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan to-neon-purple animate-pulse">
                            Sai Gowtham
                        </span>
                    </h1>

                    <h2 className="text-2xl md:text-3xl text-gray-300 font-light">
                        Bridging Artificial Intelligence, Data Science, and Full Stack Development.
                    </h2>

                    <p className="text-lg text-gray-400 max-w-lg border-l-4 border-neon-purple pl-4">
                        Final Year AI & DS Student | SIH Participant | Innovative Problem Solver
                    </p>

                    <div className="flex flex-wrap gap-4 pt-4">
                        <motion.a
                            href="#projects"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 rounded-md bg-neon-cyan text-black font-bold flex items-center gap-2 hover:bg-white transition-colors"
                        >
                            View Projects <ArrowRight size={20} />
                        </motion.a>
                        <motion.a
                            href="#contact"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-3 rounded-md border border-neon-cyan text-neon-cyan font-bold hover:bg-neon-cyan/10 transition-colors"
                        >
                            Contact Me
                        </motion.a>
                    </div>
                </motion.div>

                {/* Hero Image / 3D Layout */}
                <motion.div
                    style={{ x, y, opacity }}
                    initial={{ x: 100, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="relative flex justify-center perspective-1000"
                >
                    <div className="relative w-80 h-80 md:w-96 md:h-96">
                        {/* Spinning decorative ring */}
                        <div className="absolute inset-0 rounded-full border-2 border-dashed border-neon-cyan/30 animate-spin-slow duration-[10s]"></div>
                        <div className="absolute -inset-4 rounded-full border border-neon-purple/20 animate-reverse-spin duration-[15s]"></div>

                        {/* Profile Image with 'Mouse Animation' effect - Glow follows mouse contextually could be added, but simple hover glow is robust */}
                        <div className="relative w-full h-full rounded-2xl overflow-hidden border-2 border-neon-cyan/50 shadow-[0_0_30px_rgba(0,243,255,0.2)] group">

                            <img
                                src="/assets/profile_new.jpg"
                                alt="Sai Gowtham"
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />


                        </div>

                        {/* Floating badges */}
                        <motion.div
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 4 }}
                            className="absolute -top-6 -right-6 bg-card-bg border border-neon-purple p-4 rounded-xl shadow-lg z-30"
                        >
                            <span className="text-neon-purple font-bold">AI & DS</span>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 10, 0] }}
                            transition={{ repeat: Infinity, duration: 5, delay: 1 }}
                            className="absolute -bottom-6 -left-6 bg-card-bg border border-neon-cyan p-4 rounded-xl shadow-lg z-30"
                        >
                            <span className="text-neon-cyan font-bold">Full Stack</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>


        </section>
    );
};

export default Hero;
