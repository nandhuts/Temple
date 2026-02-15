import { AuraCard } from "@/components/ui/AuraCard";
import { Image as ImageIcon } from "lucide-react";

export const metadata = {
    title: "Gallery - Temple Name",
    description: "Photos and videos of temple events and festivals.",
};

export default function GalleryPage() {
    const images = Array.from({ length: 6 }).map((_, i) => ({
        id: i,
        title: `Image ${i + 1}`,
        category: i % 2 === 0 ? "Festival" : "Daily Pooja",
    }));

    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Temple Gallery</h1>
                <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                    Glimpses of divinity and tradition.
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {images.map((img) => (
                    <div key={img.id} className="relative group aspect-square bg-neutral-200 dark:bg-neutral-800 rounded-lg overflow-hidden cursor-pointer">
                        {/* Placeholder */}
                        <div className="absolute inset-0 flex items-center justify-center text-neutral-400 group-hover:scale-110 transition-transform duration-500">
                            <ImageIcon size={48} />
                        </div>

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6">
                            <span className="text-gold text-xs font-bold uppercase tracking-wider mb-1">{img.category}</span>
                            <h3 className="text-white font-bold">{img.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
