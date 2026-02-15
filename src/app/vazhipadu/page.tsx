import { prisma } from "@/lib/prisma";
import VazhipaduList from "@/components/VazhipaduList";

export const metadata = {
    title: "Vazhipadu Booking - Poovathoor Sree Chavarambalam",
    description: "Book various poojas and offerings online.",
};

async function getPoojas() {
    const poojas = await prisma.pooja.findMany();
    return poojas;
}

export default async function VazhipaduPage() {
    const poojas = await getPoojas();

    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Vazhipadu Menu</h1>
                    <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                        Select from our list of traditional offerings. You can book them online or at the temple counter.
                    </p>
                    <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
                </div>

                <VazhipaduList poojas={poojas} />
            </div>
        </div>
    );
}
