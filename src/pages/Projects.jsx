import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { ExternalLink, Github } from 'lucide-react';
import { useProjects } from '../context/ProjectContext';

const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const Projects = () => {
    const { projects } = useProjects();
    const [filter, setFilter] = useState('All');
    // Compute categories dynamically from projects + 'All'
    const categories = ['All', ...new Set(projects.map(p => p.category))];

    const filteredProjects = filter === 'All'
        ? projects
        : projects.filter(project => project.category === filter);

    return (
        <div className="pt-10 pb-20">
            <section className="container mx-auto px-6 mb-16 text-center">
                <h1
                    className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up"
                >
                    Our <span className="text-accent">Work</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10 animate-fade-in-up delay-100">
                    Showcasing our expertise through successful projects and detailed case studies.
                </p>

                {/* Filters */}
                <div className="flex flex-wrap justify-center gap-4 mb-12 animate-fade-in-up delay-200">
                    {categories.map((category) => (
                        <button
                            key={category}
                            onClick={() => setFilter(category)}
                            className={`px-6 py-2 rounded-full text-sm font-medium transition-all ${filter === category
                                ? 'bg-accent text-white'
                                : 'bg-tertiary text-gray-400 hover:bg-secondary'
                                }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>
            </section>

            <section className="container mx-auto px-6">
                <motion.div
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8"
                >
                    <AnimatePresence>
                        {filteredProjects.map((project) => (
                            <motion.div
                                key={project.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                transition={{ duration: 0.3 }}
                            >
                                <Card className="overflow-hidden p-0 h-full group">
                                    <div className="relative overflow-hidden h-64">
                                        <img
                                            src={project.image}
                                            alt={project.title}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                                            <Button size="sm" variant="primary">View Details</Button>
                                            <Button size="sm" variant="secondary"><ExternalLink size={18} /></Button>
                                        </div>
                                    </div>
                                    <div className="p-6">
                                        <span className="text-accent text-sm font-medium mb-2 block">{project.category}</span>
                                        <h3 className="text-2xl font-bold mb-3">{project.title}</h3>
                                        <p className="text-gray-400">{project.description}</p>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            </section>

            {/* Future Projects Section */}
            <section className="container mx-auto px-6 mt-20 text-center">
                <motion.div
                    className="bg-[var(--bg-tertiary)] border border-[var(--border-color)] border-dashed rounded-2xl p-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeInUp}
                >
                    <h2 className="text-2xl font-bold mb-4">Future Projects</h2>
                    <p className="text-[var(--text-secondary)] mb-6">
                        We are constantly innovating. Stay tuned for our upcoming internal tools and SaaS products.
                    </p>
                    <Button variant="outline">Subscribe for Updates</Button>
                </motion.div>
            </section>
        </div>
    );
};

export default Projects;
