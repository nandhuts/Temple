import { AuraCard } from "@/components/ui/AuraCard";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export const metadata = {
    title: "Contact Us - Temple Name",
    description: "Get in touch with us for queries and bookings.",
};

export default function ContactPage() {
    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Contact Us</h1>
                <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                    We are here to assist you. Reach out to us for any queries.
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
            </div>

            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                {/* Contact Info */}
                <div className="space-y-6">
                    <AuraCard>
                        <h2 className="text-2xl font-bold text-maroon mb-6">Temple Office</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-sandalwood/20 p-3 rounded-full text-maroon shrink-0">
                                    <MapPin size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-neutral-900 dark:text-white">Address</h3>
                                    <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed">
                                        Sri Temple Trust,<br />
                                        Temple Road, Spiritual City,<br />
                                        Kerala, India - 670001
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-sandalwood/20 p-3 rounded-full text-maroon shrink-0">
                                    <Phone size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-neutral-900 dark:text-white">Phone</h3>
                                    <p className="text-neutral-600 dark:text-neutral-400">+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-sandalwood/20 p-3 rounded-full text-maroon shrink-0">
                                    <Mail size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-neutral-900 dark:text-white">Email</h3>
                                    <p className="text-neutral-600 dark:text-neutral-400">contact@templename.com</p>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                <div className="bg-sandalwood/20 p-3 rounded-full text-maroon shrink-0">
                                    <Clock size={24} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-neutral-900 dark:text-white">Office Hours</h3>
                                    <p className="text-neutral-600 dark:text-neutral-400">9:00 AM - 5:00 PM</p>
                                </div>
                            </div>
                        </div>
                    </AuraCard>

                    <div className="h-64 bg-neutral-200 rounded-xl overflow-hidden shadow-inner flex items-center justify-center text-neutral-500">
                        Map Integration Placeholder
                    </div>
                </div>

                {/* Inquiry Form */}
                <AuraCard className="bg-white dark:bg-neutral-900">
                    <h2 className="text-2xl font-bold text-maroon mb-6">Send an Enquiry</h2>
                    <form className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Name</label>
                            <input
                                type="text"
                                className="w-full rounded-md border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 shadow-sm focus:border-maroon focus:ring-maroon py-2 px-3"
                                placeholder="Your Name"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Phone</label>
                            <input
                                type="tel"
                                className="w-full rounded-md border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 shadow-sm focus:border-maroon focus:ring-maroon py-2 px-3"
                                placeholder="Phone Number"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-neutral-700 dark:text-neutral-300 mb-1">Message</label>
                            <textarea
                                rows={4}
                                className="w-full rounded-md border-neutral-300 dark:border-neutral-700 bg-neutral-50 dark:bg-neutral-800 shadow-sm focus:border-maroon focus:ring-maroon py-2 px-3"
                                placeholder="How can we help you?"
                            />
                        </div>
                        <button
                            type="button"
                            className="w-full bg-maroon hover:bg-maroon-light text-white font-bold py-3 rounded-md transition-colors shadow-md"
                        >
                            Send Message
                        </button>
                    </form>
                </AuraCard>
            </div>
        </div>
    );
}
