"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { EventData } from "@/lib/types/types";

export default function TicketPurchasePage({ params }: { params: { eventId: string } }) {
    const [event, setEvent] = useState<EventData | null>(null);
    const [loading, setLoading] = useState(true);
    const [buyer, setBuyer] = useState({ name: "", phone: "", email: "", paymentMethod: "mpesa" });
    const router = useRouter();

    if (loading) return <p className="text-center py-10">Loading event details...</p>;
    if (!event) return <p className="text-center py-10">Event not found.</p>;

    async function handlePurchase() {
        if (!buyer.name || !buyer.phone) {
            return;
        }

        // --- MOCK PAYMENT ---        
        await new Promise((res) => setTimeout(res, 2000)); // simulate delay

        // Redirect to QR code
        router.push(`/tickets/${params.eventId}/qr?name=${buyer.name}&phone=${buyer.phone}`);
    }

    return (
        <div className="max-w-md mx-auto p-6 space-y-4 bg-card rounded-xl shadow-lg mt-8">
            <h1 className="text-xl font-semibold text-center">🎟 Buy Ticket for {event.title}</h1>
            <p className="text-center text-sm text-muted-foreground">
                Date: {event.date} • Price: KES {event.price.toLocaleString()}
            </p>

            <div className="space-y-3">
                <div>
                    <Label>Name</Label>
                    <Input value={buyer.name} onChange={(e) => setBuyer({ ...buyer, name: e.target.value })} />
                </div>
                <div>
                    <Label>Phone</Label>
                    <Input value={buyer.phone} onChange={(e) => setBuyer({ ...buyer, phone: e.target.value })} />
                </div>
                <div>
                    <Label>Email</Label>
                    <Input value={buyer.email} onChange={(e) => setBuyer({ ...buyer, email: e.target.value })} />
                </div>
                <div>
                    <Label>Payment Method</Label>
                    <select
                        value={buyer.paymentMethod}
                        onChange={(e) => setBuyer({ ...buyer, paymentMethod: e.target.value })}
                        className="w-full border rounded-md p-2 bg-background text-foreground"
                    >
                        <option value="mpesa">M-Pesa</option>
                        <option value="card">Card</option>
                    </select>
                </div>

                <Button onClick={handlePurchase} className="w-full bg-accent hover:bg-accent/90">
                    Pay Now
                </Button>
            </div>
        </div>
    );
}
