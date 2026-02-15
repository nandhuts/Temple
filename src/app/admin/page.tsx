import { AuraCard } from "@/components/ui/AuraCard";
import { prisma } from "@/lib/prisma";
import AdminPoojaManager from "@/components/AdminPoojaManager";

export const metadata = {
    title: "Admin Dashboard - Poovathoor Sree Chavarambalam",
    description: "Manage temple operations.",
    robots: "noindex, nofollow",
};

async function getPoojas() {
    const poojas = await prisma.pooja.findMany();
    return poojas;
}

export default async function AdminPage() {
    const poojas = await getPoojas();

    return (
        <div className="min-h-screen bg-neutral-100 dark:bg-neutral-900 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-neutral-900 dark:text-white mb-8">Admin Dashboard</h1>

                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
                    {/* Quick Stats */}
                    <AuraCard className="bg-white dark:bg-neutral-800">
                        <h2 className="text-xl font-bold mb-4">Overview</h2>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-sandalwood/10 p-4 rounded-lg">
                                <div className="text-2xl font-bold text-maroon">12</div>
                                <div className="text-sm text-neutral-600">New Bookings</div>
                            </div>
                            <div className="bg-gold/10 p-4 rounded-lg">
                                <div className="text-2xl font-bold text-maroon">₹5,000</div>
                                <div className="text-sm text-neutral-600">Donations Today</div>
                            </div>
                        </div>
                    </AuraCard>

                    {/* Manage Events - Placeholder for now */}
                    <AuraCard className="bg-white dark:bg-neutral-800 hover:shadow-lg transition-shadow cursor-pointer">
                        <h2 className="text-xl font-bold mb-2">Manage Events</h2>
                        <p className="text-sm text-neutral-600 mb-4">Update upcoming festivals and calendar events.</p>
                        <button className="text-maroon font-semibold hover:underline">Go to Events &rarr;</button>
                    </AuraCard>

                    {/* Donations - Placeholder for now */}
                    <AuraCard className="bg-white dark:bg-neutral-800 hover:shadow-lg transition-shadow cursor-pointer">
                        <h2 className="text-xl font-bold mb-2">Donation Reports</h2>
                        <p className="text-sm text-neutral-600 mb-4">Track online and offline donations.</p>
                        <button className="text-maroon font-semibold hover:underline">View Reports &rarr;</button>
                    </AuraCard>
                </div>

                {/* Pooja Management Section */}
                <section>
                    <AdminPoojaManager initialPoojas={poojas} />
                </section>
            </div>
        </div>
    );
}
