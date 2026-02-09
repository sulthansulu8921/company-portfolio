import React from 'react';

import { ArrowRight, Code, Smartphone, Globe, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Button from '../components/common/Button';
import Card from '../components/common/Card';

const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const Home = () => {
    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <div className="mb-8 inline-block animate-fade-in-up">
                        <span className="py-2 px-4 rounded-full glass text-accent text-sm font-medium border border-accent/20">
                            🚀 Elevate Your Digital Presence
                        </span>
                    </div>

                    <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight animate-fade-in-up delay-100">
                        Build the <span className="text-gradient-accent">Future</span> with <br />
                        <span className="text-gradient">Modern Technology</span>
                    </h1>

                    <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in-up delay-200">
                        We transform ideas into powerful digital experiences.
                        Full-stack development, mobile apps, and enterprise solutions customized for your growth.
                    </p>

                    <div className="flex flex-col md:flex-row items-center justify-center gap-4 animate-fade-in-up delay-300">
                        <Link to="/contact">
                            <Button size="lg" className="group shadow-xl shadow-accent/20">
                                Start Your Project
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </Link>
                        <Link to="/projects">
                            <Button variant="secondary" size="lg" className="glass hover:bg-white/5">
                                View Portfolio
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>

            {/* Value Proposition / Services Snapshot */}
            <section className="section relative z-10">
                <div className="container mx-auto px-6">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Why Choose Us?</h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">
                            We deliver excellence through innovation, employing the latest tech stacks to ensure your rapid growth and scalability.
                        </p>
                    </motion.div>

                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        <Card variants={fadeInUp} className="glass-card hover:border-accent/50 transition-colors duration-300">
                            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                                <Code className="w-7 h-7 text-accent" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Modern Tech Stack</h3>
                            <p className="text-gray-400">
                                Built with React, Python, Node.js, and modern frameworks for maximum performance and scalability.
                            </p>
                        </Card>

                        <Card variants={fadeInUp} className="glass-card hover:border-accent/50 transition-colors duration-300">
                            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                                <Smartphone className="w-7 h-7 text-accent" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Mobile First</h3>
                            <p className="text-gray-400">
                                Responsive designs that look and work perfectly on every device, from mobile phones to large desktops.
                            </p>
                        </Card>

                        <Card variants={fadeInUp} className="glass-card hover:border-accent/50 transition-colors duration-300">
                            <div className="w-14 h-14 bg-accent/10 rounded-2xl flex items-center justify-center mb-6">
                                <Zap className="w-7 h-7 text-accent" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Fast Delivery</h3>
                            <p className="text-gray-400">
                                Agile development process ensures rapid iteration and timely delivery without compromising quality.
                            </p>
                        </Card>
                    </motion.div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="section relative z-10">
                <div className="container mx-auto px-6 text-center">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                        className="glass-card rounded-3xl p-12 md:p-20 relative overflow-hidden text-center"
                    >
                        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-accent/5 to-purple-500/5 z-0"></div>
                        <div className="relative z-10">
                            <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Scale Your Business?</h2>
                            <p className="text-gray-400 text-lg mb-8 max-w-2xl mx-auto">
                                Let's discuss how our technology solutions can solve your business challenges and drive growth.
                            </p>
                            <Link to="/contact">
                                <Button size="lg" className="shadow-lg shadow-accent/20">Get in Touch</Button>
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Home;
