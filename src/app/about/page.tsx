import { AuraCard } from "@/components/ui/AuraCard";
import Image from "next/image";

export const metadata = {
    title: "About Us - Temple Name",
    description: "History and significance of the Temple.",
};

export default function AboutPage() {
    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-serif font-bold text-maroon mb-4">About The Temple</h1>
                    <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                        Discover the rich history, legends, and spiritual significance of our sacred abode.
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
                </div>

                <div className="space-y-12">
                    {/* Main Deity Section */}
                    <section className="grid md:grid-cols-2 gap-8 items-center">
                        <div className="relative aspect-[4/3] bg-neutral-200 rounded-xl overflow-hidden shadow-lg transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            {/* Placeholder for Deity Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-neutral-400 bg-sandalwood/20">
                                Deity Image
                            </div>
                        </div>
                        <div>
                            <h2 className="text-3xl font-serif font-bold text-maroon mb-4">The Main Deity</h2>
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
                                The presiding deity of the temple is [Deity Name], known for [Attribute, e.g., benevolence and grace].
                                Devotees believe that offering prayers here brings peace, prosperity, and fulfillment of wishes.
                            </p>
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed">
                                The idol is Swayambhu (self-manifested) and has been worshipped for centuries. The distinct
                                feature of the deity is [Unique Feature].
                            </p>
                        </div>
                    </section>

                    {/* Sthala Charithram / History */}
                    <AuraCard className="bg-white dark:bg-neutral-900 border-none shadow-md">
                        <h2 className="text-2xl font-bold text-maroon mb-4 text-center">Sthala Charithram (Temple History)</h2>
                        <div className="prose dark:prose-invert max-w-none text-neutral-700 dark:text-neutral-300">
                            <p className="mb-4">
                                The history of the temple dates back to [Year/Century]. Legend says that [Sage/King Name]
                                performed penance here and was blessed with the darshan of the Lord.
                            </p>
                            <p className="mb-4">
                                Over the centuries, the temple was renovated by the [Dynasty Name] kings, who added the
                                majestic gopuram and the intricate wood carvings that adorn the sanctum sanctorum.
                            </p>
                            <p>
                                A unique tradition of this temple is [Unique Tradition], which is followed strictly to this day.
                            </p>
                        </div>
                    </AuraCard>

                    {/* Architecture */}
                    <section className="grid md:grid-cols-2 gap-8 items-center md:flex-row-reverse">
                        <div className="order-last md:order-first">
                            <h2 className="text-3xl font-serif font-bold text-maroon mb-4">Architecture</h2>
                            <p className="text-neutral-700 dark:text-neutral-300 leading-relaxed mb-4">
                                The temple is a classic example of [Architecture Style, e.g., Kerala] architecture.
                                The structure is characterized by [Feature 1], [Feature 2], and [Feature 3].
                            </p>
                            <ul className="list-disc list-inside text-neutral-700 dark:text-neutral-300 space-y-2">
                                <li>Copper-roofed kinetic structure</li>
                                <li>Intricate wood carvings depicting Puranic scenes</li>
                                <li>Granite stone steps leading to the temple pond</li>
                            </ul>
                        </div>
                        <div className="relative aspect-[4/3] bg-neutral-200 rounded-xl overflow-hidden shadow-lg transform -rotate-2 hover:rotate-0 transition-transform duration-500">
                            {/* Placeholder for Architecture Image */}
                            <div className="absolute inset-0 flex items-center justify-center text-neutral-400 bg-sandalwood/20">
                                Temple Architecture
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
}
