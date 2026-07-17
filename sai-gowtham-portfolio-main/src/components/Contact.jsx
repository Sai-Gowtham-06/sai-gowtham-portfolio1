import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Github, Linkedin, Send } from 'lucide-react';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (error) {
            console.error(error);
            setStatus('error');
        }
    };

    return (
        <section id="contact" className="py-20 bg-dark-bg relative overflow-hidden">
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold font-outfit mb-12 text-center">
                    Get In <span className="text-neon-cyan">Touch</span>
                </h2>

                <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Info */}
                    <motion.div
                        initial={{ x: -20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <p className="text-gray-300 text-lg">
                            I'm always interested in hearing about new projects and opportunities in AI, Data Science, and Web Development.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                    <MapPin className="text-neon-purple" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Location</h4>
                                    <p>Thiruvallur, Tamil Nadu</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 text-gray-300 hover:text-white transition-colors">
                                <div className="p-3 bg-white/5 rounded-lg border border-white/10">
                                    <Mail className="text-neon-cyan" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-white">Email</h4>
                                    <p>gambusaigowtham@gmail.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4 pt-6">
                            <a href="https://github.com/Sai-Gowtham-06" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-neon-cyan hover:text-black transition-all">
                                <Github size={20} />
                            </a>
                            <a href="https://www.linkedin.com/in/sai-gowtham-453862302" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/5 rounded-full hover:bg-neon-purple hover:text-white transition-all">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ x: 20, opacity: 0 }}
                        whileInView={{ x: 0, opacity: 1 }}
                        viewport={{ once: true }}
                        className="bg-card-bg p-8 rounded-2xl border border-white/5 shadow-2xl"
                    >
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-dark-bg border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none focus:ring-1 focus:ring-neon-cyan transition-colors"
                                    placeholder="Your Name"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                    className="w-full bg-dark-bg border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none focus:ring-1 focus:ring-neon-cyan transition-colors"
                                    placeholder="your@email.com"
                                />
                            </div>

                            <div>
                                <label className="block text-gray-400 mb-2 text-sm">Message</label>
                                <textarea
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    rows="4"
                                    className="w-full bg-dark-bg border border-white/10 rounded-lg p-3 text-white focus:border-neon-cyan focus:outline-none focus:ring-1 focus:ring-neon-cyan transition-colors"
                                    placeholder="Your message..."
                                ></textarea>
                            </div>

                            <button
                                type="submit"
                                disabled={status === 'sending' || status === 'success'}
                                className="w-full bg-gradient-to-r from-neon-cyan to-neon-purple text-white font-bold py-3 rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                            >
                                {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message Sent!' : 'Send Message'}
                                <Send size={18} />
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
