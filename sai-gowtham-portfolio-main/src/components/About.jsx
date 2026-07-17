import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const About = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    const itemVariants = {
        hidden: { x: -20, opacity: 0 },
        visible: { x: 0, opacity: 1 }
    };

    return (
        <section id="about" className="py-20 bg-dark-bg/50 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    ref={ref}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    className="max-w-4xl mx-auto "
                >
                    <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold font-outfit mb-8 text-center">
                        About <span className="text-neon-cyan">Me</span>
                    </motion.h2>

                    <div className="grid md:grid-cols-3 gap-8 items-center bg-card-bg p-8 rounded-2xl border border-neon-purple/20 shadow-[0_0_20px_rgba(188,19,254,0.1)]">
                        <motion.div variants={itemVariants} className="md:col-span-3 space-y-6">
                            <p className="text-gray-300 text-lg leading-relaxed">
                                I am currently pursuing my B.Tech in <span className="text-white font-semibold">Artificial Intelligence and Data Science</span> (Final Year) at Prathyusha Engineering College.
                                I am passionate about building <span className="text-neon-cyan">AI agents</span>, analyzing complex data, and creating full-stack web applications.
                            </p>
                            <p className="text-gray-300 text-lg leading-relaxed">
                                I bridge the gap between <span className="text-neon-purple">technical logic</span> and <span className="text-neon-cyan">user-centric design</span>, aiming to solve real-world problems through innovative technology.
                            </p>

                            <div className="pt-4 border-t border-gray-800">
                                <h3 className="text-xl font-outfit font-semibold mb-3 text-white">Languages Spoken</h3>
                                <div className="flex gap-4">
                                    {['English', 'Tamil', 'Telugu'].map((lang, index) => (
                                        <span key={index} className="px-4 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300 text-sm">
                                            {lang}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default About;
