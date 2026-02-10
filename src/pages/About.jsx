import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Lightbulb, Zap, Lock, Handshake } from 'lucide-react';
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

const About = () => {
    return (
        <div className="pt-20 pb-20">
            {/* Hero / Intro */}
            <section className="container mx-auto px-6 mb-20">
                <div className="flex flex-col md:flex-row items-center gap-12">
                    <div className="md:w-1/2">
                        <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
                            We are <span className="text-accent">Innovators</span>,<br />
                            Creators, and Partners.
                        </h1>
                        <p className="text-lg text-gray-400 mb-6 leading-relaxed animate-fade-in-up delay-100">
                            Founded with a vision to bridge the gap between complex technology and business success, we are a team of passionate developers and designers. We don't just write code; we build solutions that drive growth and efficiency.
                        </p>
                        <div className="grid grid-cols-2 gap-4 animate-fade-in-up delay-200">
                            {['Client-Centric Approach', 'Agile Methodology', 'Scalable Architecture', '24/7 Support'].map((item, i) => (
                                <div key={i} className="flex items-center space-x-2 text-gray-400">
                                    <CheckCircle className="text-accent" size={20} />
                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <motion.div
                        className="md:w-1/2"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        <div className="grid grid-cols-2 gap-4">
                            <Card variants={fadeInUp} className="text-center py-8 glass-card border-white/5">
                                <Lightbulb className="w-10 h-10 text-accent mx-auto mb-3" />
                                <h3 className="text-3xl font-bold mb-1">Innovation</h3>
                                <p className="text-gray-400 text-sm">Driving creative solutions</p>
                            </Card>
                            <Card variants={fadeInUp} className="text-center py-8 glass-card border-white/5">
                                <Zap className="w-10 h-10 text-accent mx-auto mb-3" />
                                <h3 className="text-3xl font-bold mb-1">Speed</h3>
                                <p className="text-gray-400 text-sm">Fast delivery without compromise</p>
                            </Card>
                            <Card variants={fadeInUp} className="text-center py-8 glass-card border-white/5">
                                <Lock className="w-10 h-10 text-accent mx-auto mb-3" />
                                <h3 className="text-3xl font-bold mb-1">Security</h3>
                                <p className="text-gray-400 text-sm">Protecting your data & systems</p>
                            </Card>
                            <Card variants={fadeInUp} className="text-center py-8 glass-card border-white/5">
                                <Handshake className="w-10 h-10 text-accent mx-auto mb-3" />
                                <h3 className="text-3xl font-bold mb-1">Long-term Client Relationships</h3>
                                <p className="text-gray-400 text-sm">Partnerships built on trust</p>
                            </Card>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Tech Stack */}
            <section className="bg-secondary/50 py-20">
                <div className="container mx-auto px-6">
                    <motion.div
                        className="text-center mb-12"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={fadeInUp}
                    >
                        <h2 className="text-3xl font-bold mb-4">Our Tech Stack</h2>
                        <p className="text-gray-400">We use the latest tools and frameworks to ensure performance and scalability.</p>
                    </motion.div>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-4 gap-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-100px" }}
                        variants={staggerContainer}
                    >
                        <motion.div variants={fadeInUp} className="space-y-4">
                            <h3 className="text-xl font-semibold border-b border-white/10 pb-2 text-accent">Frontend</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>React.js / Next.js</li>
                                <li>Vue.js</li>
                                <li>Tailwind CSS</li>
                                <li>TypeScript</li>
                            </ul>
                        </motion.div>
                        <motion.div variants={fadeInUp} className="space-y-4">
                            <h3 className="text-xl font-semibold border-b border-white/10 pb-2 text-accent">Backend</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>Node.js / Express</li>
                                <li>Python / Django / Flask</li>
                                <li>PostgreSQL / MongoDB</li>
                                <li>GraphQL</li>
                            </ul>
                        </motion.div>
                        <motion.div variants={fadeInUp} className="space-y-4">
                            <h3 className="text-xl font-semibold border-b border-white/10 pb-2 text-accent">Mobile</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>React Native</li>
                                <li>Flutter</li>
                                <li>iOS (Swift)</li>
                                <li>Android (Kotlin)</li>
                            </ul>
                        </motion.div>
                        <motion.div variants={fadeInUp} className="space-y-4">
                            <h3 className="text-xl font-semibold border-b border-white/10 pb-2 text-accent">DevOps & Tools</h3>
                            <ul className="space-y-2 text-gray-400">
                                <li>AWS / Google Cloud</li>
                                <li>Docker / Kubernetes</li>
                                <li>CI/CD Pipelines</li>
                                <li>Figma / Adobe XD</li>
                            </ul>
                        </motion.div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
