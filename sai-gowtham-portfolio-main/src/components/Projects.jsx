import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ExternalLink, Github, Zap } from 'lucide-react';

const Projects = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const projects = [
        {
            title: "Electronic Tongue",
            tagline: "SIH Prototype",
            description: "A website maker and prototype for an electronic tongue device designed to analyze liquid properties.",
            tags: ["Prototype", "SIH", "IoT"],
            highlight: true
        },
        {
            title: "OS/Web AI Agent",
            tagline: "Intelligent Automation",
            description: "An intelligent agent designed to assist software developers with OS tasks and website navigation autmation.",
            tags: ["AI Agent", "Automation", "Python"]
        },
        {
            title: "Stock Market AI Prediction",
            tagline: "Financial Forecasting",
            description: "A predictive model analyzing market trends for accurate stock forecasting using historical data.",
            tags: ["ML", "Finance", "Predictive Analytics"]
        },
        {
            title: "Business Analytics Agent",
            tagline: "Data Insights",
            description: "An AI tool designed to automate data analytics for actionable business insights.",
            tags: ["Analytics", "Business Intelligence", "AI"]
        }
    ];

    return (
        <section id="projects" className="py-20 bg-dark-bg/50 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    ref={ref}
                    initial={{ opacity: 0, y: 50 }}
                    animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center">
                        Featured <span className="text-neon-purple">Projects</span>
                    </h2>

                    <div className="grid md:grid-cols-2 gap-8">
                        {projects.map((project, index) => (
                            <motion.div
                                key={index}
                                whileHover={{ y: -10 }}
                                className={`relative group p-1 rounded-2xl bg-gradient-to-r ${project.highlight ? 'from-neon-cyan via-white to-neon-purple' : 'from-gray-800 to-gray-900'} transition-all duration-300`}
                            >
                                <div className="bg-card-bg h-full rounded-xl p-6 relative overflow-hidden group-hover:bg-opacity-90 transition-all">

                                    {project.highlight && (
                                        <div className="absolute top-4 right-4 animate-pulse">
                                            <Zap className="text-yellow-400 w-6 h-6 fill-current" />
                                        </div>
                                    )}

                                    <h3 className="text-2xl font-bold text-white mb-2 font-outfit">{project.title}</h3>
                                    <p className="text-neon-cyan text-sm mb-4 uppercase tracking-wider">{project.tagline}</p>

                                    <p className="text-gray-400 mb-6 min-h-[60px]">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-6">
                                        {project.tags.map((tag, tIdx) => (
                                            <span key={tIdx} className="px-3 py-1 bg-white/5 rounded-md text-xs text-gray-300 border border-white/10">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity translate-y-4 group-hover:translate-y-0 duration-300">
                                        <button className="flex items-center gap-2 text-white hover:text-neon-cyan transition-colors font-medium">
                                            <Github size={18} /> Code
                                        </button>
                                        <button className="flex items-center gap-2 text-white hover:text-neon-purple transition-colors font-medium">
                                            <ExternalLink size={18} /> Demo
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Projects;
