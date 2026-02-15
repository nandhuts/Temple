'use client';

import Link from "next/link";
import { AuraCard } from "@/components/ui/AuraCard";
import { Clock, Calendar, HandHeart, Sparkles } from "lucide-react";
import { useLanguage } from "@/lib/language-context";

export default function HomeContent() {
    const { t } = useLanguage();

    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="/temple-hero.jpg"
                        alt="Poovathoor Sree Chavarambalam"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
                </div>

                <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
                    <h1 className="text-5xl md:text-7xl font-bold font-serif text-gold mb-6 animate-fade-in-up drop-shadow-lg">
                        {t('home.welcome')}
                    </h1>
                    <p className="text-xl md:text-2xl text-neutral-700 dark:text-neutral-300 mb-8 max-w-2xl mx-auto font-light leading-relaxed">
                        {t('home.subtitle')}
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Link
                            href="/vazhipadu"
                            className="bg-maroon hover:bg-maroon-light text-white px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            {t('home.book_vazhipadu')}
                        </Link>
                        <Link
                            href="/donate"
                            className="bg-white text-maroon border-2 border-maroon hover:bg-maroon-light/10 px-8 py-4 rounded-full text-lg font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                        >
                            {t('home.make_donation')}
                        </Link>
                    </div>
                </div>
            </section>

            {/* Today's Pooja Timings */}
            <section className="py-20 bg-white dark:bg-black">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-maroon mb-4 font-serif">{t('home.todays_pooja')}</h2>
                        <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <AuraCard delay={0.1} className="text-center">
                            <div className="w-16 h-16 bg-sandalwood-light/30 rounded-full flex items-center justify-center mx-auto mb-4 text-maroon">
                                <Clock size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{t('home.morning_pooja')}</h3>
                            <p className="text-neutral-600 dark:text-neutral-400">
                                Nirmalyam: 5:00 AM<br />
                                Usha Pooja: 6:30 AM<br />
                                Closing: 10:00 AM
                            </p>
                        </AuraCard>

                        <AuraCard delay={0.2} className="text-center border-gold border-2 transform scale-105 shadow-2xl">
                            <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-4 text-maroon">
                                <Sparkles size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">Special Event</h3>
                            <p className="text-maroon font-semibold">
                                Pradosham Pooja
                            </p>
                            <p className="text-neutral-600 dark:text-neutral-400 mt-2">
                                Today at 6:00 PM
                            </p>
                            <Link href="/events" className="text-sm text-maroon hover:underline mt-4 inline-block">
                                View Details
                            </Link>
                        </AuraCard>

                        <AuraCard delay={0.3} className="text-center">
                            <div className="w-16 h-16 bg-sandalwood-light/30 rounded-full flex items-center justify-center mx-auto mb-4 text-maroon">
                                <Clock size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-2">{t('home.evening_pooja')}</h3>
                            <p className="text-neutral-600 dark:text-neutral-400">
                                Opening: 5:00 PM<br />
                                Deeparadhana: 6:45 PM<br />
                                Athazha Pooja: 8:00 PM
                            </p>
                        </AuraCard>
                    </div>
                </div>
            </section>

            {/* Quick Actions */}
            <section className="py-20 bg-sandalwood-light/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: t('nav.vazhipadu'), icon: Sparkles, desc: "Offer prayers for your loved ones", link: "/vazhipadu" },
                            { title: t('nav.donate'), icon: HandHeart, desc: "Support temple activities", link: "/donate" },
                            { title: t('nav.events'), icon: Calendar, desc: "Upcoming festivals & programs", link: "/events" },
                            { title: t('footer.gallery'), icon: Sparkles, desc: "View temple photos & videos", link: "/gallery" },
                        ].map((item, index) => (
                            <Link key={item.title} href={item.link}>
                                <div className="bg-white dark:bg-neutral-900 p-6 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border border-neutral-100 dark:border-neutral-800 group h-full">
                                    <div className="w-12 h-12 bg-maroon/10 rounded-lg flex items-center justify-center text-maroon mb-4 group-hover:bg-maroon group-hover:text-white transition-colors">
                                        <item.icon size={24} />
                                    </div>
                                    <h3 className="text-lg font-bold mb-2 text-neutral-900 dark:text-white">{item.title}</h3>
                                    <p className="text-sm text-neutral-600 dark:text-neutral-400">{item.desc}</p>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
