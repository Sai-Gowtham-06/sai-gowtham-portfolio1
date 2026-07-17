import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Globe, Code, PenTool, Users } from 'lucide-react';

const Skills = () => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    const categories = [
        {
            title: "Core AI & Data Science",
            icon: <Brain className="w-6 h-6 text-neon-purple" />,
            skills: ["Data Analytics", "Machine Learning", "Model Training", "Deep Learning", "NLP", "Computer Vision", "TensorFlow", "PyTorch", "Pandas/NumPy"]
        },
        {
            title: "Web Development",
            icon: <Globe className="w-6 h-6 text-neon-cyan" />,
            skills: ["React.js", "Node.js", "HTML", "CSS", "JavaScript"]
        },
        {
            title: "Programming",
            icon: <Code className="w-6 h-6 text-green-400" />,
            skills: ["Python", "Java", "C"]
        },
        {
            title: "Tools",
            icon: <PenTool className="w-6 h-6 text-orange-400" />,
            skills: ["MySQL", "PowerBI", "MS Excel", "Git/GitHub"]
        },
        {
            title: "Soft Skills",
            icon: <Users className="w-6 h-6 text-pink-400" />,
            skills: ["Communication", "Problem Solving", "Leadership", "Teamwork", "Adaptability", "Time Management", "Critical Thinking", "Continuous Learning"]
        }
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1 }
    };

    return (
        <section id="skills" className="py-20 bg-dark-bg relative overflow-hidden">
            {/* Background glow */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-neon-purple/10 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                >
                    <motion.h2 variants={itemVariants} className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center">
                        My <span className="text-neon-cyan">Technical Arsenal</span>
                    </motion.h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {categories.map((category, idx) => (
                            <motion.div
                                key={idx}
                                variants={itemVariants}
                                className="bg-card-bg p-6 rounded-xl border border-white/5 hover:border-neon-cyan/50 hover:shadow-[0_0_15px_rgba(0,243,255,0.15)] transition-all group"
                            >
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="p-3 bg-white/5 rounded-lg group-hover:bg-neon-cyan/10 transition-colors">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">{category.title}</h3>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, sIdx) => (
                                        <span
                                            key={sIdx}
                                            className="px-3 py-1 text-sm rounded-full bg-white/5 text-gray-400 border border-white/5 hover:border-neon-purple/50 hover:text-white transition-all cursor-default"
                                        >
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;
