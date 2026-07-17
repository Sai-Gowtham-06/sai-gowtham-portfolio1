import React from 'react';
import { motion } from 'framer-motion';
import { Award, CheckCircle } from 'lucide-react';

const Certifications = () => {
    const certifications = [
        {
            title: "Smart India Hackathon (SIH)",
            issuer: "Participant",
            details: "Electronic Tongue Prototype",
            icon: <Award className="w-6 h-6 text-yellow-500" />
        },
        {
            title: "AI & ML Internship",
            issuer: "Virtual Tech Company",
            details: "Completed 15-day internship in the domain of Artificial Intelligence and Machine Learning.",
            icon: <Award className="w-6 h-6 text-cyan-400" />
        },
        {
            title: "AWS Certification",
            issuer: "AWS Academy",
            details: "Completion certificate for cloud basics and core AWS services.",
            icon: <CheckCircle className="w-6 h-6 text-orange-500" />
        },
        {
            title: "MongoDB Basics",
            issuer: "MongoDB University",
            details: "Completed training on database fundamentals, schemas, and queries.",
            icon: <CheckCircle className="w-6 h-6 text-green-400" />
        },
        {
            title: "Coursera Certifications",
            issuer: "Coursera",
            details: "Completed multiple course certifications in software engineering and computational sciences.",
            icon: <CheckCircle className="w-6 h-6 text-blue-400" />
        },
        {
            title: "NPTEL Certifications",
            issuer: "IIT Kharagpur/Madras",
            details: "The Joy of Computing using Python, Introduction to IoT, Programming in Java",
            icon: <CheckCircle className="w-6 h-6 text-green-500" />
        },
        {
            title: "Infosys Springboard",
            issuer: "Infosys",
            details: "Course Completion",
            icon: <CheckCircle className="w-6 h-6 text-blue-500" />
        }
    ];

    return (
        <section className="py-20 bg-dark-bg/50">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center text-white">
                    Certifications & <span className="text-neon-purple">Achievements</span>
                </h2>

                <div className="grid md:grid-cols-3 gap-6">
                    {certifications.map((cert, index) => (
                        <motion.div
                            key={index}
                            initial={{ scale: 0.9, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            whileHover={{ y: -5 }}
                            className="bg-card-bg p-6 rounded-xl border border-white/5 hover:border-neon-purple/50 transition-all"
                        >
                            <div className="mb-4 p-3 bg-white/5 rounded-full w-fit">
                                {cert.icon}
                            </div>
                            <h3 className="text-xl font-bold text-white mb-2">{cert.title}</h3>
                            <p className="text-neon-cyan text-sm mb-2">{cert.issuer}</p>
                            <p className="text-gray-400 text-sm">{cert.details}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Certifications;
