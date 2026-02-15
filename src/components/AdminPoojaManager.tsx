'use client';

import { useState } from 'react';
import { AuraCard } from "@/components/ui/AuraCard";
import { Plus, Edit, Trash2 } from "lucide-react";

interface Pooja {
    id: number;
    name: string;
    description: string | null;
    price: number;
}

export default function AdminPoojaManager({ initialPoojas }: { initialPoojas: Pooja[] }) {
    const [poojas, setPoojas] = useState(initialPoojas);
    const [isEditing, setIsEditing] = useState(false);
    const [currentPooja, setCurrentPooja] = useState<Partial<Pooja>>({});

    // Mock handlers as backend API is not fully set up for writes yet
    const handleSave = () => {
        if (currentPooja.name && currentPooja.price) {
            if (currentPooja.id) {
                // Edit existing
                setPoojas(poojas.map(p => p.id === currentPooja.id ? currentPooja as Pooja : p));
            } else {
                // Add new
                setPoojas([...poojas, { ...currentPooja, id: Date.now() } as Pooja]);
            }
            setIsEditing(false);
            setCurrentPooja({});
        }
    };

    const handleDelete = (id: number) => {
        if (confirm('Are you sure you want to delete this Pooja?')) {
            setPoojas(poojas.filter(p => p.id !== id));
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-maroon">Manage Poojas</h2>
                <button
                    onClick={() => setIsEditing(true)}
                    className="bg-maroon text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-maroon-light"
                >
                    <Plus size={20} /> Add Pooja
                </button>
            </div>

            {isEditing && (
                <AuraCard className="bg-neutral-50 dark:bg-neutral-800 border-l-4 border-maroon">
                    <h3 className="text-lg font-bold mb-4">{currentPooja.id ? 'Edit Pooja' : 'New Pooja'}</h3>
                    <div className="grid gap-4 md:grid-cols-2">
                        <div>
                            <label className="block text-sm font-medium mb-1">Name</label>
                            <input
                                type="text"
                                value={currentPooja.name || ''}
                                onChange={e => setCurrentPooja({ ...currentPooja, name: e.target.value })}
                                className="w-full p-2 rounded border"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Price (₹)</label>
                            <input
                                type="number"
                                value={currentPooja.price || ''}
                                onChange={e => setCurrentPooja({ ...currentPooja, price: Number(e.target.value) })}
                                className="w-full p-2 rounded border"
                            />
                        </div>
                        <div className="md:col-span-2">
                            <label className="block text-sm font-medium mb-1">Description</label>
                            <textarea
                                value={currentPooja.description || ''}
                                onChange={e => setCurrentPooja({ ...currentPooja, description: e.target.value })}
                                className="w-full p-2 rounded border"
                                rows={3}
                            />
                        </div>
                    </div>
                    <div className="flex gap-2 mt-4 justify-end">
                        <button
                            onClick={() => { setIsEditing(false); setCurrentPooja({}); }}
                            className="px-4 py-2 text-neutral-600 hover:text-neutral-900"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSave}
                            className="bg-maroon text-white px-6 py-2 rounded hover:bg-maroon-light"
                        >
                            Save
                        </button>
                    </div>
                </AuraCard>
            )}

            <div className="grid gap-4">
                {poojas.map((pooja) => (
                    <div key={pooja.id} className="bg-white dark:bg-neutral-900 p-4 rounded-lg shadow flex justify-between items-center">
                        <div>
                            <h4 className="font-bold text-lg">{pooja.name}</h4>
                            <p className="text-sm text-neutral-500">{pooja.description}</p>
                            <span className="text-maroon font-mono font-medium mt-1 inline-block">₹{pooja.price}</span>
                        </div>
                        <div className="flex gap-2">
                            <button
                                onClick={() => { setCurrentPooja(pooja); setIsEditing(true); }}
                                className="p-2 text-blue-600 hover:bg-blue-50 rounded"
                            >
                                <Edit size={18} />
                            </button>
                            <button
                                onClick={() => handleDelete(pooja.id)}
                                className="p-2 text-red-600 hover:bg-red-50 rounded"
                            >
                                <Trash2 size={18} />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
