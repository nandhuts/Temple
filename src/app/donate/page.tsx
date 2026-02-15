import { AuraCard } from "@/components/ui/AuraCard";
import { HandHeart, QrCode } from "lucide-react";

export const metadata = {
    title: "Donate - Temple Name",
    description: "Support the temple activities and anna danam.",
};

export default function DonatePage() {
    return (
        <div className="min-h-screen bg-offwhite dark:bg-neutral-950 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto text-center mb-12">
                <h1 className="text-4xl font-serif font-bold text-maroon mb-4">Make a Donation</h1>
                <p className="text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
                    Your contributions help in maintaining the sanctity of the temple and performing daily annadhanam.
                </p>
                <div className="w-24 h-1 bg-gradient-to-r from-sandalwood via-gold to-maroon mx-auto mt-6" />
            </div>

            <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
                {/* UPI / QR Code Section */}
                <AuraCard className="text-center">
                    <div className="w-16 h-16 bg-maroon/10 rounded-full flex items-center justify-center mx-auto mb-6 text-maroon">
                        <QrCode size={32} />
                    </div>
                    <h2 className="text-2xl font-bold mb-4">Scan to Pay</h2>
                    <div className="w-64 h-64 bg-neutral-200 mx-auto rounded-lg flex items-center justify-center mb-4 border-2 border-dashed border-neutral-300">
                        <span className="text-neutral-500">UPI QR Code Placeholder</span>
                    </div>
                    <p className="text-sm text-neutral-500">
                        Scan via GPay, PhonePe, or Paytm
                    </p>
                    <div className="mt-4 bg-neutral-100 dark:bg-neutral-800 py-2 px-4 rounded-md inline-block font-mono text-sm">
                        temple@upi
                    </div>
                </AuraCard>

                {/* Bank Details Section */}
                <AuraCard className="text-center flex flex-col justify-center">
                    <div className="w-16 h-16 bg-gold/20 rounded-full flex items-center justify-center mx-auto mb-6 text-maroon">
                        <HandHeart size={32} />
                    </div>
                    <h2 className="text-2xl font-bold mb-6">Bank Transfer</h2>

                    <div className="space-y-4 text-left p-6 bg-neutral-50 dark:bg-neutral-900 rounded-lg">
                        <div>
                            <label className="text-xs uppercase text-neutral-500 font-bold">Account Name</label>
                            <div className="font-medium text-lg">Temple Trust</div>
                        </div>
                        <div>
                            <label className="text-xs uppercase text-neutral-500 font-bold">Account Number</label>
                            <div className="font-mono text-lg">1234 5678 9012 3456</div>
                        </div>
                        <div>
                            <label className="text-xs uppercase text-neutral-500 font-bold">IFSC Code</label>
                            <div className="font-mono text-lg">SBIN0001234</div>
                        </div>
                        <div>
                            <label className="text-xs uppercase text-neutral-500 font-bold">Bank / Branch</label>
                            <div className="font-medium">SBI, City Branch</div>
                        </div>
                    </div>
                </AuraCard>
            </div>

            <div className="max-w-4xl mx-auto mt-12 bg-maroon text-white p-8 rounded-xl text-center shadow-lg">
                <h3 className="text-2xl font-bold mb-2">Tax Exemption</h3>
                <p className="opacity-90">
                    Donations above ₹500 are eligible for tax exemption under section 80G. Please contact the office for receipt.
                </p>
            </div>
        </div>
    );
}
