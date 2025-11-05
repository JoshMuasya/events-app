"use client";

import React, { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
    Calendar,
    Search,
    MapPin,
    Users,
    DollarSign,
    PlusCircle,
} from "lucide-react";
import Link from "next/link";
import { set } from "zod";
import CreateEventDialog from "./CreateEventDialog";

// 🧩 Mock Events (Replace later with Firebase API)
const mockEvents = [
    {
        id: "1",
        title: "Tech Innovators Expo 2025",
        date: "2025-12-05",
        venue: "Nairobi Convention Centre",
        attendees: 540,
        revenue: 12000,
        status: "Upcoming",
    },
    {
        id: "2",
        title: "Corporate Retreat - Team Synergy",
        date: "2025-08-18",
        venue: "Naivasha Lake Resort",
        attendees: 120,
        revenue: 5600,
        status: "Past",
    },
    {
        id: "3",
        title: "Wedding Gala Showcase",
        date: "2025-11-02",
        venue: "Twilight Luxe Gardens",
        attendees: 350,
        revenue: 9000,
        status: "Upcoming",
    },
];

export default function EventsDashboard() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");
    const [open, setOpen] = useState(false);

    const filteredEvents = mockEvents.filter((event) => {
        const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase());
        const matchesFilter = filter === "All" || event.status === filter;
        return matchesSearch && matchesFilter;
    });

    return (
        <div className="p-6 space-y-8 bg-linear-to-br from-primary/50 to-accent/50 min-h-screen backdrop-blur-sm">
            {/* ---- Header ---- */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-foreground">Events Management</h1>
                    <p className="text-muted-foreground">
                        Manage, track, and organize all events efficiently.
                    </p>
                </div>
                <Button
                    className="bg-accent hover:bg-accent/80 text-white shadow-md flex items-center gap-2"
                    onClick={() => setOpen(true)}
                >
                    <PlusCircle className="w-4 h-4" /> Create New Event
                </Button>

                <CreateEventDialog open={open} onOpenChange={setOpen} />
            </div>

            {/* ---- Filters ---- */}
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-secondary/10 dark:bg-card/30 p-4 rounded-xl backdrop-blur-md shadow-lg border border-border">
                <div className="relative w-full md:w-1/2">
                    <Search className="absolute left-3 top-2.5 h-5 w-5 text-muted-foreground" />
                    <Input
                        placeholder="Search events..."
                        className="pl-10 bg-background/60 border-border text-foreground"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex gap-2">
                    {["All", "Upcoming", "Ongoing", "Past"].map((f) => (
                        <Button
                            key={f}
                            variant={filter === f ? "default" : "outline"}
                            onClick={() => setFilter(f)}
                            className={`${filter === f
                                    ? "bg-accent text-white"
                                    : "bg-transparent text-foreground hover:bg-accent/20"
                                }`}
                        >
                            {f}
                        </Button>
                    ))}
                </div>
            </div>

            {/* ---- Events Grid ---- */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                        <Card
                            key={event.id}
                            className="bg-secondary/40 dark:bg-card/30 border border-border shadow-lg shadow-accent/40 hover:scale-[1.02] transition-transform duration-300"
                        >
                            <CardHeader>
                                <CardTitle className="flex justify-between items-center">
                                    <span>{event.title}</span>
                                    <span
                                        className={`text-xs px-3 py-1 rounded-full ${event.status === "Upcoming"
                                                ? "bg-green-400/20 text-green-600"
                                                : event.status === "Ongoing"
                                                    ? "bg-yellow-400/20 text-yellow-600"
                                                    : "bg-gray-400/20 text-gray-600"
                                            }`}
                                    >
                                        {event.status}
                                    </span>
                                </CardTitle>
                            </CardHeader>

                            <CardContent className="space-y-3 text-sm text-muted-foreground">
                                <p className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4 text-accent" /> {event.date}
                                </p>
                                <p className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4 text-accent" /> {event.venue}
                                </p>
                                <p className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-accent" /> Attendees:{" "}
                                    {event.attendees}
                                </p>
                                <p className="flex items-center gap-2">
                                    <DollarSign className="w-4 h-4 text-accent" /> Revenue: $
                                    {event.revenue.toLocaleString()}
                                </p>

                                <Link href={`/dashboard/events/${event.id}`}>
                                    <Button className="w-full mt-3 hover:bg-accent text-white">
                                        Manage Event
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))
                ) : (
                    <p className="text-muted-foreground text-center col-span-full">
                        No events found for this filter.
                    </p>
                )}
            </div>
        </div>
    );
}
