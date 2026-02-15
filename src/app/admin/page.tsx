'use client';

import { useState } from 'react';
import { AuraCard } from "@/components/ui/AuraCard";
import AdminPoojaManager from "@/components/AdminPoojaManager";
import AdminTimingsManager from "@/components/AdminTimingsManager";
import AdminGalleryManager from "@/components/AdminGalleryManager";
import { Clock, Image as ImageIcon, Sparkles, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data for initial render
const initialPoojas = [
    { id: 1, name: "Ganapathy Homam", description: "For removing obstacles", price: 500 },
    { id: 2, name: "Pushpanjali", description: "Offering of flowers", price: 20 },
    { id: 3, name: "Niramala", description: "Grand garland offering", price: 2000 },
];

export default function AdminPage() {
    const [activeTab, setActiveTab] = useState<'dashboard' | 'poojas' | 'timings' | 'gallery'>('dashboard');

    const tabs = [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'poojas', label: 'Vazhipadu Menu', icon: Sparkles },
        { id: 'timings', label: 'Pooja Timings', icon: Clock },
        { id: 'gallery', label: 'Gallery', icon: ImageIcon },
    ];

    return (
        <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-8">Admin Dashboard</h1>

                <div className="grid md:grid-cols-[250px_1fr] gap-8">
                    {/* Sidebar Navigation */}
                    <nav className="space-y-2">
                        {tabs.map((tab) => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as any)}
                                className={cn(
                                    "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors",
                                    activeTab === tab.id
                                        ? "bg-maroon text-white shadow-md"
                                        : "bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-700"
                                )}
                            >
                                <tab.icon size={18} />
                                {tab.label}
                            </button>
                        ))}
                    </nav>

                    {/* Main Content Area */}
                    <div className="space-y-6">
                        {activeTab === 'dashboard' && (
                            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                                <AuraCard className="bg-white dark:bg-neutral-800">
                                    <h2 className="text-xl font-bold mb-4">Overview</h2>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-sandalwood/10 p-4 rounded-lg">
                                            <div className="text-2xl font-bold text-maroon">12</div>
                                            <div className="text-sm text-neutral-600">New Bookings</div>
                                        </div>
                                        <div className="bg-gold/10 p-4 rounded-lg">
                                            <div className="text-2xl font-bold text-maroon">₹5,000</div>
                                            <div className="text-sm text-neutral-600">Donations</div>
                                        </div>
                                    </div>
                                </AuraCard>
                            </div>
                        )}

                        {activeTab === 'poojas' && <AdminPoojaManager initialPoojas={initialPoojas} />}
                        {activeTab === 'timings' && <AdminTimingsManager />}
                        {activeTab === 'gallery' && <AdminGalleryManager />}
                    </div>
                </div>
            </div>
        </div>
    );
}
