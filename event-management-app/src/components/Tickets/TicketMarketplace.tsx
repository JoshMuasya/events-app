"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TicketEvent } from "@/lib/types/types";

export default function TicketMarketplace() {
    const [events, setEvents] = useState<TicketEvent[]>([]);
    const [loading, setLoading] = useState(true);

    if (loading) return <p className="text-center py-10">Loading available tickets...</p>;

    if (events.length === 0)
        return <p className="text-center py-10">No paid events available right now.</p>;

    return (
        <div className="p-6 space-y-6 max-w-6xl mx-auto">
            <h1 className="text-2xl font-semibold text-center">🎟 Available Event Tickets</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {events.map((event) => (
                    <Card
                        key={event.id}
                        className="bg-secondary/20 backdrop-blur-md border-0 hover:scale-[1.02] transition-transform duration-300"
                    >
                        <CardHeader>
                            <CardTitle>{event.title}</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p>Date: {event.date}</p>
                            <p>Location: {event.location}</p>
                            <p>Price: <b>KES {event.price.toLocaleString()}</b></p>
                            <Link href={`/tickets/${event.id}`}>
                                <Button className="mt-3 w-full bg-accent hover:bg-accent/80">Buy Ticket</Button>
                            </Link>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
