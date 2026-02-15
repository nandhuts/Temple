'use client';

import { useState } from 'react';
import { AuraCard } from "@/components/ui/AuraCard";
import { Sparkles, IndianRupee } from "lucide-react";
import { PaymentModal } from "@/components/PaymentModal";

interface Pooja {
    id: number;
    name: string;
    description: string | null;
    price: number;
    timing: string | null;
}

export default function VazhipaduList({ poojas }: { poojas: Pooja[] }) {
    const [selectedPooja, setSelectedPooja] = useState<Pooja | null>(null);

    return (
        <>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {poojas.map((pooja, index) => (
                    <AuraCard key={pooja.id} delay={index * 0.1} className="hover:border-gold transition-colors group flex flex-col h-full">
                        <div className="flex justify-between items-start mb-4">
                            <div className="w-10 h-10 rounded-full bg-maroon/10 flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-white transition-colors">
                                <Sparkles size={20} />
                            </div>
                            <div className="bg-sandalwood-light/30 px-3 py-1 rounded-full text-maroon font-bold text-sm flex items-center gap-1">
                                <IndianRupee size={14} />
                                {pooja.price.toFixed(0)}
                            </div>
                        </div>

                        <h3 className="text-xl font-bold text-neutral-900 dark:text-white mb-2">
                            {pooja.name}
                        </h3>

                        <p className="text-neutral-600 dark:text-neutral-400 text-sm mb-4 flex-grow">
                            {pooja.description}
                        </p>

                        {pooja.timing && (
                            <div className="text-xs font-mono text-neutral-500 bg-neutral-100 dark:bg-neutral-800 p-2 rounded mb-4">
                                Time: {pooja.timing}
                            </div>
                        )}

                        <button
                            onClick={() => setSelectedPooja(pooja)}
                            className="w-full mt-auto bg-neutral-900 dark:bg-white text-white dark:text-black py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
                        >
                            Book Now
                        </button>
                    </AuraCard>
                ))}
            </div>

            {selectedPooja && (
                <PaymentModal
                    isOpen={!!selectedPooja}
                    onClose={() => setSelectedPooja(null)}
                    amount={selectedPooja.price}
                    itemName={selectedPooja.name}
                />
            )}
        </>
    );
}
