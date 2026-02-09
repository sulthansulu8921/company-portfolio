import React from 'react';
import { motion } from 'framer-motion';
import { Code, Smartphone, ShoppingCart, BarChart, Palette, Layout } from 'lucide-react';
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
            staggerChildren: 0.1
        }
    }
};

const services = [
    {
        icon: <Code className="w-8 h-8 text-accent" />,
        title: 'Web Development',
        description: 'Custom websites and web applications built with modern technologies.'
    },
    {
        icon: <Smartphone className="w-8 h-8 text-accent" />,
        title: 'Mobile Apps',
        description: 'Native and cross-platform mobile applications for iOS and Android.'
    },
    {
        icon: <ShoppingCart className="w-8 h-8 text-accent" />,
        title: 'E-commerce Solutions',
        description: 'Complete online stores with payment integration and inventory management.'
    },
    {
        icon: <BarChart className="w-8 h-8 text-accent" />,
        title: 'Digital Marketing',
        description: 'SEO, social media marketing, and online advertising campaigns.'
    },
    {
        icon: <Palette className="w-8 h-8 text-accent" />,
        title: 'Branding & Design',
        description: 'Exclusive logo design, refined brand identity creation, and elegant creative visual solutions.'
    },
    {
        icon: <Layout className="w-8 h-8 text-accent" />,
        title: 'UI/UX Design',
        description: 'UI/UX Design makes websites and apps look good, easy to use, and smooth for every user.'
    }
];

const Services = () => {
    return (
        <div className="pt-10 pb-20">
            <section className="container mx-auto px-6 mb-12 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
                    Our <span className="text-accent">Services</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto animate-fade-in-up delay-100">
                    Comprehensive solutions tailored to your business needs
                </p>
            </section>

            <section className="container mx-auto px-6">
                <motion.div
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                    variants={staggerContainer}
                >
                    {services.map((service, index) => (
                        <motion.div key={index} variants={fadeInUp}>
                            <Card
                                hoverEffect={false}
                                className="h-full hover:border-accent/50 transition-colors group"
                            >
                                <div className="bg-accent/10 w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-white transition-colors duration-300">
                                    {React.cloneElement(service.icon, { className: "w-8 h-8 text-accent group-hover:text-white transition-colors" })}
                                </div>
                                <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                                <p className="text-gray-400 leading-relaxed">
                                    {service.description}
                                </p>
                            </Card>
                        </motion.div>
                    ))}
                </motion.div>
            </section>
        </div>
    );
};

export default Services;
