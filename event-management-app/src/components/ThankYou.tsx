"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, QrCode, CalendarDays, Home, Ticket } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function ThankYouPage() {
    const searchParams = useSearchParams();
    const type = searchParams.get("type") || "ticket"; // "ticket" or "rsvp"
    const name = searchParams.get("name");

    const [message, setMessage] = useState({
        title: "",
        description: "",
    });

    useEffect(() => {
        if (type === "rsvp") {
            setMessage({
                title: "🎉 RSVP Confirmed!",
                description:
                    "Thank you for reserving your spot. A QR has been generated for your RSVP. We can’t wait to see you at the event.",
            });
        } else {
            setMessage({
                title: "🎟 Ticket Purchase Successful!",
                description:
                    "Your payment was confirmed. A QR code has been generated for your ticket. We can’t wait to see you at the event.",
            });
        }
    }, [type]);

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-6 bg-linear-to-br from-background to-accent/10">
            <Card className="max-w-md w-full bg-secondary/20 backdrop-blur-lg shadow-lg border border-border/30">
                <CardHeader className="text-center space-y-3">
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, damping: 12 }}
                        className="flex justify-center"
                    >
                        <CheckCircle2 className="text-primary w-16 h-16" />
                    </motion.div>
                    <CardTitle className="text-2xl font-bold text-foreground">
                        {message.title}
                    </CardTitle>
                    <p className="text-muted-foreground">{message.description}</p>
                    {name && (
                        <p className="text-sm text-muted-foreground mt-2">
                            👋 Thank you, <b>{name}</b>!
                        </p>
                    )}
                </CardHeader>

                <CardContent className="space-y-3 flex flex-col">
                    <Link
                        href={`/tickets/${searchParams.get("eventId") || ""}/qr?name=${name || ""}&phone=${searchParams.get("phone") || ""}`}
                    >
                        <Button className="w-full bg-accent hover:bg-accent/80 flex items-center justify-center gap-2">
                            <QrCode className="w-4 h-4" />
                            View / Regenerate QR Code
                        </Button>
                    </Link>

                    <Link href="/tickets">
                        <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                            <Ticket className="w-4 h-4" />
                            View Other Ticketed Events
                        </Button>
                    </Link>

                    <Link href="/events">
                        <Button variant="outline" className="w-full flex items-center justify-center gap-2">
                            <CalendarDays className="w-4 h-4" />
                            Browse Upcoming Events
                        </Button>
                    </Link>

                    <Link href="/">
                        <Button variant="ghost" className="w-full flex items-center justify-center gap-2">
                            <Home className="w-4 h-4" />
                            Back to Home
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}
