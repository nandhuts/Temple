'use client';

import { useState } from 'react';
import { X, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface PaymentModalProps {
    isOpen: boolean;
    onClose: () => void;
    amount: number;
    itemName: string;
}

export function PaymentModal({ isOpen, onClose, amount, itemName }: PaymentModalProps) {
    const [step, setStep] = useState<'details' | 'processing' | 'success'>('details');

    const handlePayment = () => {
        setStep('processing');
        setTimeout(() => {
            setStep('success');
        }, 2000);
    };

    const handleClose = () => {
        setStep('details'); // Reset
        onClose();
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-white dark:bg-neutral-900 rounded-xl shadow-2xl max-w-md w-full overflow-hidden"
                >
                    {/* Header */}
                    <div className="flex justify-between items-center p-4 border-b border-neutral-100 dark:border-neutral-800">
                        <h3 className="font-bold text-lg">Checkout</h3>
                        <button onClick={handleClose} className="text-neutral-500 hover:text-red-500">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="p-6">
                        {step === 'details' && (
                            <div className="space-y-4">
                                <div className="bg-neutral-50 dark:bg-neutral-800 p-4 rounded-lg space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-neutral-500">Item:</span>
                                        <span className="font-medium">{itemName}</span>
                                    </div>
                                    <div className="flex justify-between text-lg font-bold">
                                        <span>Total:</span>
                                        <span className="text-maroon">₹{amount}</span>
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="block text-sm font-medium">Devotee Name</label>
                                    <input type="text" className="w-full border rounded-lg p-2 bg-transparent" placeholder="Enter name" />

                                    <label className="block text-sm font-medium">Nakshatram (Star)</label>
                                    <select className="w-full border rounded-lg p-2 bg-transparent">
                                        <option>Select Star</option>
                                        <option>Aswathi</option>
                                        <option>Bharani</option>
                                        <option>Karthika</option>
                                        {/* Add more stars */}
                                    </select>
                                </div>

                                <button
                                    onClick={handlePayment}
                                    className="w-full bg-maroon hover:bg-maroon-light text-white font-bold py-3 rounded-lg mt-4 transition-colors"
                                >
                                    Pay ₹{amount}
                                </button>
                            </div>
                        )}

                        {step === 'processing' && (
                            <div className="py-12 flex flex-col items-center justify-center text-center">
                                <Loader2 size={48} className="animate-spin text-maroon mb-4" />
                                <h3 className="text-xl font-bold mb-2">Processing Payment...</h3>
                                <p className="text-neutral-500">Please do not close this window.</p>
                            </div>
                        )}

                        {step === 'success' && (
                            <div className="py-8 flex flex-col items-center justify-center text-center">
                                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-4">
                                    <CheckCircle size={32} />
                                </div>
                                <h3 className="text-xl font-bold mb-2 text-green-700">Booking Confirmed!</h3>
                                <p className="text-neutral-500 mb-6">You will receive a confirmation SMS shortly.</p>
                                <button
                                    onClick={handleClose}
                                    className="bg-neutral-900 text-white px-6 py-2 rounded-lg font-medium"
                                >
                                    Done
                                </button>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
}
