import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    // Seed Poojas
    const poojas = [
        {
            name: 'Pushpanjali',
            description: 'Offering of flowers to the deity',
            price: 20.0,
            timing: 'Morning & Evening',
        },
        {
            name: 'Paal Payasam',
            description: 'Sweet milk pudding offering',
            price: 150.0,
            timing: 'Morning only',
        },
        {
            name: 'Ganapathy Homam',
            description: 'Ritual for removing obstacles',
            price: 500.0,
            timing: 'Morning 5:30 AM',
        },
        {
            name: 'Bhagavati Seva',
            description: 'Evening worship of the Goddess',
            price: 750.0,
            timing: 'Evening 6:30 PM',
        },
    ];

    for (const pooja of poojas) {
        await prisma.pooja.create({
            data: pooja,
        });
    }

    // Seed Events
    const events = [
        {
            title: 'Maha Shivaratri',
            description: 'A night dedicated to Lord Shiva with special poojas and bhajans.',
            date: new Date('2026-02-15T18:00:00Z'), // Example date
        },
        {
            title: 'Vishu Celebration',
            description: 'New Year celebration with Vishu Kani and distribution of coins.',
            date: new Date('2026-04-14T05:00:00Z'),
        },
    ];

    for (const event of events) {
        await prisma.event.create({
            data: event,
        });
    }

    console.log('Seed data inserted successfully.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
