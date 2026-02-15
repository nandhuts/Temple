'use client';

import { useState } from 'react';
import { AuraCard } from "@/components/ui/AuraCard";
import { Plus, Trash2, Image as ImageIcon, Link as LinkIcon } from "lucide-react";

interface GalleryImage {
    id: number;
    url: string;
    caption: string;
}

export default function AdminGalleryManager() {
    const [images, setImages] = useState<GalleryImage[]>([
        { id: 1, url: '/temple-hero.jpg', caption: 'Main Deity' },
        { id: 2, url: 'https://images.unsplash.com/photo-1582510003544-bea4db74088a?q=80&w=1974', caption: 'Temple Architecture' },
    ]);
    const [newUrl, setNewUrl] = useState('');
    const [newCaption, setNewCaption] = useState('');

    const handleAdd = () => {
        if (newUrl) {
            setImages([...images, { id: Date.now(), url: newUrl, caption: newCaption }]);
            setNewUrl('');
            setNewCaption('');
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Delete this image?')) {
            setImages(images.filter(img => img.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-maroon">Manage Gallery</h2>

            {/* Add New Image */}
            <AuraCard className="bg-neutral-50 dark:bg-neutral-800 border-l-4 border-gold">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                    <ImageIcon size={20} /> Add New Image
                </h3>
                <div className="flex gap-4 flex-col md:flex-row">
                    <div className="flex-grow space-y-2">
                        <div className="flex items-center gap-2 bg-white dark:bg-neutral-900 border rounded p-2">
                            <LinkIcon size={16} className="text-neutral-400" />
                            <input
                                type="text"
                                value={newUrl}
                                onChange={(e) => setNewUrl(e.target.value)}
                                placeholder="Image URL (e.g., https://...)"
                                className="w-full bg-transparent outline-none text-sm"
                            />
                        </div>
                        <input
                            type="text"
                            value={newCaption}
                            onChange={(e) => setNewCaption(e.target.value)}
                            placeholder="Caption (Optional)"
                            className="w-full p-2 border rounded text-sm"
                        />
                    </div>
                    <button
                        onClick={handleAdd}
                        disabled={!newUrl}
                        className="bg-neutral-900 dark:bg-white text-white dark:text-black px-6 py-2 rounded font-medium hover:opacity-90 disabled:opacity-50 h-fit self-end md:self-auto"
                    >
                        Add Image
                    </button>
                </div>
            </AuraCard>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {images.map((img) => (
                    <div key={img.id} className="group relative aspect-square bg-neutral-200 rounded-lg overflow-hidden border border-neutral-200">
                        <img src={img.url} alt={img.caption} className="w-full h-full object-cover" />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-2">
                            <p className="text-white text-xs truncate font-medium">{img.caption || 'No Caption'}</p>
                            <button
                                onClick={() => handleDelete(img.id)}
                                className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded hover:bg-red-600"
                            >
                                <Trash2 size={14} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
