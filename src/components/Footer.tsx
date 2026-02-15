import Link from 'next/link';
import { Facebook, Instagram, Twitter, MapPin, Phone, Mail } from 'lucide-react';

export function Footer() {
    return (
        <footer className="bg-neutral-900 text-neutral-300 py-12 mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Temple Info */}
                <div>
                    <div className="flex items-center gap-2 mb-4">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-maroon to-gold flex items-center justify-center text-white font-bold">
                            ॐ
                        </div>
                        <span className="font-serif text-xl font-bold text-white tracking-wide">
                            Temple Name
                        </span>
                    </div>
                    <p className="text-sm text-neutral-400 mb-6">
                        A place of peace, devotion, and spiritual awakening. Join us in our daily prayers and festivals.
                    </p>
                    <div className="flex space-x-4">
                        <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
                        <a href="#" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
                        <a href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><Link href="/about" className="hover:text-gold transition-colors">About Us</Link></li>
                        <li><Link href="/pooja-timings" className="hover:text-gold transition-colors">Pooja Timings</Link></li>
                        <li><Link href="/vazhipadu" className="hover:text-gold transition-colors">Book Vazhipadu</Link></li>
                        <li><Link href="/gallery" className="hover:text-gold transition-colors">Gallery</Link></li>
                        <li><Link href="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
                    </ul>
                </div>

                {/* Contact Info */}
                <div>
                    <h3 className="text-white font-semibold mb-4">Contact Us</h3>
                    <ul className="space-y-3 text-sm">
                        <li className="flex items-start gap-3">
                            <MapPin size={18} className="text-gold shrink-0" />
                            <span>123 Temple Road, Spiritual City,<br />Kerala, India - 670001</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone size={18} className="text-gold shrink-0" />
                            <span>+91 98765 43210</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail size={18} className="text-gold shrink-0" />
                            <span>info@templename.com</span>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-neutral-800 text-center text-sm text-neutral-500">
                &copy; {new Date().getFullYear()} Poovathoor sree chavarambalam. All rights reserved.
            </div>
        </footer>
    );
}
