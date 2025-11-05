"use client";
import React, { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

// ✅ Define ticket type
interface Ticket {
    id: string;
    name: string;
    phone: string;
    ticketType: string;
    eventId: string;
    status: string;
}

export default function TicketQRPage({ params }: { params: { id: string } }) {
    const [ticket, setTicket] = useState<Ticket | null>(null);
    const [lookup, setLookup] = useState({ name: "", phone: "" });
    const searchParams = useSearchParams();

    const nameParam = searchParams.get("name");
    const phoneParam = searchParams.get("phone");
    const eventId = params.id;

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6">
            <Card className="w-full max-w-md bg-secondary/20 backdrop-blur-md">
                <CardHeader>
                    <CardTitle className="text-center">🎟 Your Ticket QR Code</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col items-center space-y-4">
                    {ticket ? (
                        <>
                            <p className="text-sm text-muted-foreground text-center">
                                Name: {ticket.name}<br />Type: {ticket.ticketType}
                            </p>
                        </>
                    ) : (
                        <div className="space-y-3 w-full">
                            <Input
                                placeholder="Enter name"
                                value={lookup.name}
                                onChange={(e) => setLookup({ ...lookup, name: e.target.value })}
                            />
                            <Input
                                placeholder="Enter phone"
                                value={lookup.phone}
                                onChange={(e) => setLookup({ ...lookup, phone: e.target.value })}
                            />
                            <Button
                                className="w-full bg-accent"
                            >
                                Generate QR Code
                            </Button>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}
