import React from 'react';
import { Link } from 'react-router-dom';
import { Github, Twitter, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import Button from '../common/Button';

const Footer = () => {
    return (
        <footer className="bg-[var(--bg-secondary)] border-t border-[var(--border-color)] pt-16 pb-8">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    {/* Company Info */}
                    <div>
                        <h3 className="text-2xl font-bold mb-4">Dev<span className="text-[var(--accent-primary)]">Start</span></h3>
                        <p className="text-[var(--text-secondary)] mb-6">
                            Building the future of digital experiences with modern technology and innovative design.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="p-2 bg-[var(--bg-tertiary)] rounded-full hover:text-[var(--accent-primary)] transition-colors">
                                <Github size={20} />
                            </a>
                            <a href="#" className="p-2 bg-[var(--bg-tertiary)] rounded-full hover:text-[var(--accent-primary)] transition-colors">
                                <Twitter size={20} />
                            </a>
                            <a href="#" className="p-2 bg-[var(--bg-tertiary)] rounded-full hover:text-[var(--accent-primary)] transition-colors">
                                <Linkedin size={20} />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">About Us</Link></li>
                            <li><Link to="/services" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">Services</Link></li>
                            <li><Link to="/projects" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">Portfolio</Link></li>
                            <li><Link to="/contact" className="text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start space-x-3 text-[var(--text-secondary)]">
                                <MapPin size={20} className="text-[var(--accent-primary)] shrink-0 mt-1" />
                                <span>123 Innovation Street,<br />Tech City, TC 90210</span>
                            </li>
                            <li className="flex items-center space-x-3 text-[var(--text-secondary)]">
                                <Mail size={20} className="text-[var(--accent-primary)] shrink-0" />
                                <span>hello@devstart.com</span>
                            </li>
                            <li className="flex items-center space-x-3 text-[var(--text-secondary)]">
                                <Phone size={20} className="text-[var(--accent-primary)] shrink-0" />
                                <span>+1 (555) 123-4567</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-lg font-semibold mb-6">Newsletter</h4>
                        <p className="text-[var(--text-secondary)] mb-4">Subscribe to get the latest news and updates.</p>
                        <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
                            <input
                                type="email"
                                placeholder="Your email address"
                                className="w-full px-4 py-3 bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg focus:outline-none focus:border-[var(--accent-primary)] text-white"
                            />
                            <Button type="submit" className="w-full">Subscribe</Button>
                        </form>
                    </div>
                </div>

                <div className="border-t border-[var(--border-color)] pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-[var(--text-secondary)] text-sm text-center md:text-left">
                        &copy; {new Date().getFullYear()} DevStart. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0 text-sm text-[var(--text-secondary)]">
                        <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
