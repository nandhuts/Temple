import { AuraCard } from "@/components/ui/AuraCard";
import { prisma } from "@/lib/prisma";
import { Calendar, MapPin } from "lucide-react";
import Image from "next/image";

export const metadata = {
    title: "Events & Festivals - Temple Name",
    description: "Upcoming festivals and cultural events at the temple.",
};

async function getEvents() {
    const events = await prisma.event.findMany({
        orderBy: { date: 'asc' },
    });
    return events;
}

export default async function EventsPage() {
    const events = await getEvents();

    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Upcoming Events</h1>
                    <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                        Join us in celebrating our rich traditions and festivals. Mark your calendars for these auspicious occasions.
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
                </div>

                {events.length === 0 ? (
                    <div className="text-center py-20 bg-white dark:bg-neutral-900 rounded-xl shadow-sm">
                        <Calendar className="mx-auto h-12 w-12 text-neutral-400" />
                        <h3 className="mt-2 text-lg font-medium text-neutral-900 dark:text-white">No upcoming events</h3>
                        <p className="mt-1 text-neutral-500">Check back later for updates.</p>
                    </div>
                ) : (
                    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                        {events.map((event, index) => (
                            <AuraCard key={event.id} delay={index * 0.1} className="flex flex-col h-full hover:shadow-xl transition-shadow">
                                <div className="aspect-video relative bg-neutral-100 rounded-lg mb-4 overflow-hidden">
                                    {/* Placeholder for event image if not available */}
                                    <div className="absolute inset-0 flex items-center justify-center bg-sandalwood/10 text-maroon">
                                        <Calendar size={48} opacity={0.2} />
                                    </div>
                                    {event.image && (
                                        <Image
                                            src={event.image}
                                            alt={event.title}
                                            fill
                                            className="object-cover"
                                        />
                                    )}
                                    <div className="absolute top-2 right-2 bg-white/90 backdrop-blur text-maroon px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                        {event.date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                                    {event.title}
                                </h3>

                                <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4 flex-grow">
                                    {event.description}
                                </p>

                                <div className="mt-auto flex items-center gap-2 text-sm text-neutral-500 border-t border-neutral-100 dark:border-neutral-800 pt-4">
                                    <MapPin size={16} />
                                    <span>{event.location || 'Temple Premises'}</span>
                                </div>
                            </AuraCard>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
