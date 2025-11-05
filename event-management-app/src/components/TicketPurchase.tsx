"use client";
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const ticketSchema = z.object({
    name: z.string().min(2, "Name is required"),
    email: z.string().email("Invalid email"),
    phone: z.string().min(10, "Phone number required"),
    ticketType: z.enum(["RSVP", "Regular", "VIP"]),
});

export default function TicketPurchase({ eventId }: { eventId: string }) {
    const [loading, setLoading] = useState(false);
    
    const form = useForm({
        resolver: zodResolver(ticketSchema),
        defaultValues: { ticketType: "RSVP" },
    });

    const onSubmit = (data: z.infer<typeof ticketSchema>) => {
        console.log("Purchasing ticket for event:", eventId, data);
    }

    return (
        <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="max-w-md mx-auto p-6 rounded-xl bg-card shadow-lg space-y-4"
        >
            <div>
                <Label>Name</Label>
                <Input {...form.register("name")} />
            </div>

            <div>
                <Label>Email</Label>
                <Input {...form.register("email")} />
            </div>

            <div>
                <Label>Phone</Label>
                <Input {...form.register("phone")} />
            </div>

            <div>
                <Label>Ticket Type</Label>
                <select
                    {...form.register("ticketType")}
                    className="w-full p-2 border rounded-md bg-background text-foreground"
                >
                    <option value="RSVP">RSVP (Free)</option>
                    <option value="Regular">Regular - $10</option>
                    <option value="VIP">VIP - $25</option>
                </select>
            </div>

            <Button type="submit" disabled={loading} className="w-full bg-accent hover:bg-accent/90">
                {loading ? "Processing..." : "Confirm Ticket"}
            </Button>
        </form>
    );
}
