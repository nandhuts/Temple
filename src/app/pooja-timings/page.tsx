import { AuraCard } from "@/components/ui/AuraCard";
import { Clock, Sunrise, Sun, Sunset, Moon } from "lucide-react";

export const metadata = {
    title: "Pooja Timings - Temple Name",
    description: "Daily pooja schedule and special timings.",
};

export default function PoojaTimingsPage() {
    const timings = [
        {
            period: "Morning",
            icon: Sunrise,
            schedule: [
                { time: "5:00 AM", event: "Nadal Thurakkal (Opening)" },
                { time: "5:15 AM", event: "Nirmalyam" },
                { time: "6:00 AM", event: "Usha Pooja" },
                { time: "8:00 AM", event: "Pantheeradi Pooja" },
                { time: "10:00 AM", event: "Nadal Adakkal (Closing)" },
            ],
        },
        {
            period: "Evening",
            icon: Sunset,
            schedule: [
                { time: "5:00 PM", event: "Nadal Thurakkal (Opening)" },
                { time: "6:45 PM", event: "Deeparadhana" },
                { time: "7:30 PM", event: "Athazha Pooja" },
                { time: "8:00 PM", event: "Nadal Adakkal (Closing)" },
            ],
        },
    ];

    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Daily Pooja Timings</h1>
                    <p className="text-neutral-600 dark:text-neutral-400">
                        Please note that timings may change on special festival days.
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
                </div>

                <div className="grid gap-8 md:grid-cols-2">
                    {timings.map((session, index) => (
                        <AuraCard key={session.period} delay={index * 0.2} className="h-full">
                            <div className="flex items-center gap-4 mb-6 border-b border-neutral-100 dark:border-neutral-800 pb-4">
                                <div className="w-12 h-12 rounded-full bg-sandalwood/20 flex items-center justify-center text-maroon">
                                    <session.icon size={24} />
                                </div>
                                <h2 className="text-2xl font-bold text-neutral-800 dark:text-white">
                                    {session.period} Session
                                </h2>
                            </div>
                            <ul className="space-y-4">
                                {session.schedule.map((item, idx) => (
                                    <li key={idx} className="flex justify-between items-center group">
                                        <span className="font-mono text-neutral-500 font-medium group-hover:text-maroon transition-colors">
                                            {item.time}
                                        </span>
                                        <span className="font-medium text-neutral-800 dark:text-neutral-200">
                                            {item.event}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </AuraCard>
                    ))}
                </div>

                <div className="mt-12">
                    <AuraCard delay={0.4} className="bg-maroon text-white border-none">
                        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                            <div>
                                <h3 className="text-xl font-bold mb-2 flex items-center gap-2">
                                    <Moon className="text-gold" size={24} /> Special Days
                                </h3>
                                <p className="text-white/80">
                                    On days involving special rituals like Udayasthamana Pooja, the temple will remain open throughout the day.
                                </p>
                            </div>
                            <div className="text-right hidden md:block">
                                <div className="text-4xl font-bold text-gold">24/7</div>
                                <div className="text-sm opacity-75">Divine Presence</div>
                            </div>
                        </div>
                    </AuraCard>
                </div>
            </div>
        </div>
    );
}
