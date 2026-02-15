'use client';

import { useState } from 'react';
import { AuraCard } from "@/components/ui/AuraCard";
import { Edit, Save, Plus, Trash2 } from "lucide-react";

interface TimingSession {
    id: string;
    name: string; // e.g., "Morning Session"
    events: { time: string; event: string }[];
}

export default function AdminTimingsManager() {
    const [sessions, setSessions] = useState<TimingSession[]>([
        {
            id: 'morning',
            name: 'Morning Session',
            events: [
                { time: '5:00 AM', event: 'Nadal Thurakkal (Opening)' },
                { time: '5:15 AM', event: 'Nirmalyam' },
                { time: '6:00 AM', event: 'Usha Pooja' },
                { time: '10:00 AM', event: 'Nadal Adakkal (Closing)' },
            ]
        },
        {
            id: 'evening',
            name: 'Evening Session',
            events: [
                { time: '5:00 PM', event: 'Nadal Thurakkal (Opening)' },
                { time: '6:45 PM', event: 'Deeparadhana' },
                { time: '8:00 PM', event: 'Nadal Adakkal (Closing)' },
            ]
        }
    ]);

    const updateEvent = (sessionId: string, index: number, field: 'time' | 'event', value: string) => {
        const newSessions = [...sessions];
        const session = newSessions.find(s => s.id === sessionId);
        if (session) {
            session.events[index] = { ...session.events[index], [field]: value };
            setSessions(newSessions);
        }
    };

    const addEvent = (sessionId: string) => {
        const newSessions = [...sessions];
        const session = newSessions.find(s => s.id === sessionId);
        if (session) {
            session.events.push({ time: '', event: 'New Event' });
            setSessions(newSessions);
        }
    };

    const removeEvent = (sessionId: string, index: number) => {
        const newSessions = [...sessions];
        const session = newSessions.find(s => s.id === sessionId);
        if (session) {
            session.events.splice(index, 1);
            setSessions(newSessions);
        }
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-maroon">Daily Pooja Timings</h2>
                <button className="text-sm bg-neutral-200 hover:bg-neutral-300 px-3 py-1 rounded text-neutral-700">
                    Reset to Default
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {sessions.map((session) => (
                    <AuraCard key={session.id} className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800">
                        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                            {session.name}
                        </h3>

                        <div className="space-y-3">
                            {session.events.map((item, idx) => (
                                <div key={idx} className="flex gap-2 items-center">
                                    <input
                                        type="text"
                                        value={item.time}
                                        onChange={(e) => updateEvent(session.id, idx, 'time', e.target.value)}
                                        className="w-24 p-2 text-sm border rounded font-mono"
                                        placeholder="Time"
                                    />
                                    <input
                                        type="text"
                                        value={item.event}
                                        onChange={(e) => updateEvent(session.id, idx, 'event', e.target.value)}
                                        className="flex-grow p-2 text-sm border rounded"
                                        placeholder="Event Name"
                                    />
                                    <button
                                        onClick={() => removeEvent(session.id, idx)}
                                        className="text-red-500 hover:bg-red-50 p-1 rounded"
                                    >
                                        <Trash2 size={16} />
                                    </button>
                                </div>
                            ))}

                            <button
                                onClick={() => addEvent(session.id)}
                                className="w-full py-2 border-2 border-dashed border-neutral-300 rounded text-neutral-500 hover:border-maroon hover:text-maroon transition-colors flex items-center justify-center gap-2 text-sm font-medium"
                            >
                                <Plus size={16} /> Add Timing
                            </button>
                        </div>
                    </AuraCard>
                ))}
            </div>

            <div className="flex justify-end">
                <button className="bg-maroon text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-maroon-light shadow-md transition-all">
                    <Save size={18} /> Save Changes
                </button>
            </div>
        </div>
    );
}
