import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Button from '../components/common/Button';

const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
};

const Contact = () => {
    const form = useRef();
    const [status, setStatus] = useState('idle'); // idle, sending, success, error
    const [formData, setFormData] = useState({
        user_name: '',
        user_email: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus('sending');

        // REPLACE THESE WITH YOUR ACTUAL KEYS
        // Service ID: service_5bcdq4k (From your screenshot)
        // Template ID: Create a template in EmailJS and get the ID (e.g., template_xxxxx)
        // Public Key: Get this from Account > API Keys (e.g., user_xxxxx or public_key_xxxxx)

        const serviceID = 'service_5bcdq4k';
        const templateID = 'template_uOeqgkr';
        const publicKey = 'XMvqlUfCfCdstU-Va';
        emailjs.sendForm(serviceID, templateID, form.current, publicKey)
            .then((result) => {
                console.log(result.text);
                setStatus('success');
                setFormData({ user_name: '', user_email: '', subject: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            }, (error) => {
                console.log(error.text);
                setStatus('error');
                setTimeout(() => setStatus('idle'), 5000);
            });
    };

    return (
        <div className="pt-20 pb-20">
            <section className="container mx-auto px-6 mb-16 text-center">
                <h1 className="text-4xl md:text-5xl font-bold mb-6 animate-fade-in-up">
                    Get in <span className="text-accent">Touch</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto animate-fade-in-up delay-100">
                    Have a project in mind? We'd love to hear from you. Send us a message and we'll respond as soon as possible.
                </p>
            </section>

            <section className="container mx-auto px-6">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Contact Info */}
                    <motion.div
                        className="lg:w-1/3 space-y-8"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={fadeInUp}
                    >
                        <div className="glass-card p-8 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                            <div className="space-y-6">
                                <div className="flex items-start space-x-4">
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-zinc-800 p-3 rounded-lg text-accent">
                                        <Mail size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white">Email Us</h4>
                                        <p className="text-gray-400">sulthanshafeer714@gmail.com</p>
                                    </div>
                                </div>

                                <div className="flex items-start space-x-4">
                                    <div className="bg-zinc-800 p-3 rounded-lg text-accent">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white">Call Us</h4>
                                        <p className="text-gray-400">+91 8921624007</p>
                                    </div>
                                </div>


                                <div className="flex items-start space-x-4">
                                    <div className="bg-zinc-800 p-3 rounded-lg text-accent">
                                        <Phone size={24} />
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-semibold text-white">Call Us</h4>
                                        <p className="text-gray-400">+91 9497180892</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Map Placeholder */}
                        <div className="h-64 bg-secondary rounded-2xl border border-white/10 flex items-center justify-center text-gray-400">
                            <span className="flex items-center gap-2"><MapPin /> Map Integration</span>
                        </div>
                    </motion.div>

                    {/* Contact Form */}
                    <motion.div
                        className="lg:w-2/3 bg-secondary p-8 md:p-12 rounded-2xl border border-white/10 relative overflow-hidden"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-50px" }}
                        variants={fadeInUp}
                        transition={{ delay: 0.2 }}
                    >
                        <form ref={form} className="space-y-6" onSubmit={sendEmail}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="user_name" className="text-sm font-medium text-gray-400">Your Name</label>
                                    <input
                                        type="text"
                                        id="user_name"
                                        name="user_name"
                                        value={formData.user_name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-primary border border-white/10 rounded-lg focus:outline-none focus:border-accent text-white transition-colors"
                                        placeholder="John Doe"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="user_email" className="text-sm font-medium text-gray-400">Email Address</label>
                                    <input
                                        type="email"
                                        id="user_email"
                                        name="user_email"
                                        value={formData.user_email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 bg-primary border border-white/10 rounded-lg focus:outline-none focus:border-accent text-white transition-colors"
                                        placeholder="john@example.com"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-400">Subject</label>
                                <input
                                    type="text"
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-primary border border-white/10 rounded-lg focus:outline-none focus:border-accent text-white transition-colors"
                                    placeholder="Project Inquiry"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-400">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="6"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 bg-primary border border-white/10 rounded-lg focus:outline-none focus:border-accent text-white transition-colors resize-none"
                                    placeholder="Tell us about your project..."
                                ></textarea>
                            </div>

                            <div className="flex items-center gap-4">
                                <Button
                                    size="lg"
                                    className="w-full md:w-auto"
                                    disabled={status === 'sending'}
                                >
                                    {status === 'sending' ? (
                                        <>Sending... <Loader2 className="ml-2 w-5 h-5 animate-spin" /></>
                                    ) : (
                                        <>Send Message <Send className="ml-2 w-5 h-5" /></>
                                    )}
                                </Button>

                                <AnimatePresence>
                                    {status === 'success' && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center text-accent"
                                        >
                                            <CheckCircle className="mr-2" size={20} />
                                            <span>Message sent successfully!</span>
                                        </motion.div>
                                    )}
                                    {status === 'error' && (
                                        <motion.div
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0 }}
                                            className="flex items-center text-red-500"
                                        >
                                            <AlertCircle className="mr-2" size={20} />
                                            <span>Failed to send. Check console and keys.</span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
