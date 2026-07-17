import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';

const Experience = () => {
    const experiences = [
        {
            company: "Sadre Solutions",
            role: "Web Development Intern",
            duration: "June - Present",
            description: "Worked on web development projects, designing and implementing modern front-end interfaces and integration services."
        },
        {
            company: "Virtual Tech Company",
            role: "AI & ML Intern",
            duration: "15 Days",
            description: "Focused on AI/ML applications, exploring data preprocessing, model selection, and training strategies."
        },
        {
            company: "Retech Solution Pvt Ltd",
            role: "Intern",
            duration: "15 Days",
            description: "Gained hands-on experience in technical problem solving and software development workflows."
        },
        {
            company: "CodeBind Technologies",
            role: "Intern",
            duration: "15 Days",
            description: "Worked on web technologies and understood the development lifecycle of modern applications."
        }
    ];

    return (
        <section id="experience" className="py-20 bg-dark-bg">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center text-white">
                    Experience & <span className="text-neon-cyan">Internships</span>
                </h2>

                <div className="max-w-3xl mx-auto space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ x: -50, opacity: 0 }}
                            whileInView={{ x: 0, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="flex gap-4 group"
                        >
                            <div className="flex flex-col items-center">
                                <div className="w-12 h-12 rounded-full bg-card-bg border border-neon-cyan/30 flex items-center justify-center group-hover:bg-neon-cyan/20 transition-colors">
                                    <Briefcase className="w-5 h-5 text-neon-cyan" />
                                </div>
                                <div className="w-0.5 grow bg-gray-800 group-hover:bg-neon-cyan/20 transition-colors my-2"></div>
                            </div>

                            <div className="bg-card-bg p-6 rounded-xl border border-white/5 w-full hover:border-neon-cyan/30 transition-all shadow-lg">
                                <div className="flex justify-between items-start mb-2">
                                    <h3 className="text-xl font-bold text-white">{exp.company}</h3>
                                    <span className="text-sm text-neon-purple font-mono border border-neon-purple/30 px-2 py-1 rounded">{exp.duration}</span>
                                </div>
                                <h4 className="text-lg text-gray-300 mb-2">{exp.role}</h4>
                                <p className="text-gray-400 text-sm">
                                    {exp.description}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
