"use client"

import React, { useState } from 'react'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs'
import { Card } from '../ui/card'
import { Button } from '../ui/button'
import { Calendar, DollarSign, MapPin, Pencil, Trash2, Users } from 'lucide-react'
import { useParams } from 'next/navigation'

// 🧩 Mock role (replace with Firebase auth role later)
const currentUser = {
    role: "admin", // "admin" | "organizer" | "provider" | "staff" | "guest"
};

const userRole =
    (currentUser?.role as
        | "admin"
        | "organizer"
        | "provider"
        | "staff"
        | "guest") ?? "guest";

// 🧩 Mock Event Data
const eventData = {
    id: "1",
    title: "Tech Expo 2025",
    date: "Dec 5, 2025",
    time: "9:00 AM - 5:00 PM",
    venue: "Nairobi Convention Centre",
    attendees: 530,
    revenue: "$12,000",
    status: "Upcoming",
    description:
        "An exciting exhibition showcasing the latest innovations in technology, startups, and digital transformation across Africa.",
};

const EventId = () => {
    const { id } = useParams();
    const [activeTab, setActiveTab] = useState("overview");

    const handleDeleteEvent = () => {
        const confirmDelete = confirm("Are you sure you want to delete this event?");
        if (confirmDelete) {
            alert("Event deleted successfully (mock action).");
            // TODO: Implement Firebase delete logic
        }
    };

    return (
        <div className="p-6 space-y-8 bg-linear-to-br from-primary/40 to-accent/20 rounded-2xl min-h-screen backdrop-blur-sm">
            {/* ---- Header ---- */}
            <Card className="bg-secondary/10 dark:bg-card/30 border border-border shadow-lg shadow-accent/30 p-6">
                <div className="flex flex-col md:flex-row justify-between gap-6">
                    <div className="space-y-2">
                        <h1 className="text-3xl font-bold text-foreground">
                            {eventData.title}
                        </h1>
                        <p className="text-muted-foreground text-sm">{eventData.description}</p>

                        <div className="flex flex-wrap gap-3 text-sm mt-4 text-muted-foreground">
                            <span className="flex items-center gap-2">
                                <Calendar className="w-4 h-4 text-accent" />
                                {eventData.date} • {eventData.time}
                            </span>
                            <span className="flex items-center gap-2">
                                <MapPin className="w-4 h-4 text-accent" />
                                {eventData.venue}
                            </span>
                            <span className="flex items-center gap-2">
                                <Users className="w-4 h-4 text-accent" />
                                {eventData.attendees} RSVP’d
                            </span>
                            <span className="flex items-center gap-2">
                                <DollarSign className="w-4 h-4 text-accent" />
                                {eventData.revenue}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row items-start md:items-center gap-3">
                        {(userRole === "admin" || userRole === "organizer") && (
                            <>
                                <Button
                                    variant="outline"
                                    className="hover:bg-accent/70 flex items-center gap-2"
                                >
                                    <Pencil className="w-4 h-4" /> Edit
                                </Button>
                                <Button
                                    variant="destructive"
                                    className="flex items-center gap-2 bg-red-600 hover:bg-red-700"
                                    onClick={handleDeleteEvent}
                                >
                                    <Trash2 className="w-4 h-4" /> Delete
                                </Button>
                            </>
                        )}

                        {userRole === "provider" && (
                            <Button className="bg-accent hover:bg-accent/80 text-white">
                                Place Bid
                            </Button>
                        )}

                        {userRole === "guest" && (
                            <Button className="bg-accent hover:bg-accent/80 text-white">
                                RSVP Now
                            </Button>
                        )}
                    </div>
                </div>
            </Card>

            {/* ---- Tabs ---- */}
            <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
                <TabsList className="bg-secondary/20 p-2 rounded-xl flex flex-wrap gap-2 justify-start">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    {(userRole === "admin" || userRole === "organizer" || userRole === "staff") && (
                        <TabsTrigger value="attendees">Attendees</TabsTrigger>
                    )}
                    {(userRole === "admin" || userRole === "organizer" || userRole === "staff") && (
                        <TabsTrigger value="tasks">Tasks</TabsTrigger>
                    )}
                    {(userRole === "admin" || userRole === "organizer" || userRole === "staff") && (
                        <TabsTrigger value="vendors">Vendors</TabsTrigger>
                    )}
                    {(userRole === "admin" || userRole === "organizer") && (
                        <TabsTrigger value="analytics">Analytics</TabsTrigger>
                    )}
                    {(userRole === "admin" || userRole === "organizer" || userRole === "provider" || userRole === "staff") && (
                        <TabsTrigger value="media">Media</TabsTrigger>
                    )}
                    {(userRole !== "guest") && (
                        <TabsTrigger value="chat">Chat / Updates</TabsTrigger>
                    )}
                    {(userRole === "provider" || userRole === "admin" || userRole === "organizer") && (
                        <TabsTrigger value="bidding">Bidding</TabsTrigger>
                    )}
                </TabsList>

                {/* ---- Tab Contents ---- */}
                <TabsContent value="overview">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Overview</h2>
                        <p className="text-muted-foreground text-sm">
                            This tab provides a general summary of the event, including key details, recent updates, and readiness status.
                        </p>
                    </Card>
                </TabsContent>

                <TabsContent value="attendees">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Attendees</h2>
                        {(userRole === "admin" || userRole === "organizer" || userRole === "staff") && (
                            <p className="text-muted-foreground text-sm">
                                View and manage attendee lists, RSVP statuses, or ticket information here.
                            </p>
                        )}

                        {(userRole === "provider") && (
                            <p className="text-muted-foreground text-sm">
                                View attendee lists, RSVP statuses, or ticket information here.
                            </p>
                        )}
                    </Card>
                </TabsContent>

                <TabsContent value="tasks">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Tasks</h2>
                        <p className="text-muted-foreground text-sm">
                            Assign and track staff responsibilities, setup duties, and logistics tasks.
                        </p>
                    </Card>
                </TabsContent>

                <TabsContent value="vendors">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Vendors</h2>
                        <p className="text-muted-foreground text-sm">
                            Manage service providers, review bids, and check which providers are confirmed for this event.
                        </p>
                    </Card>
                </TabsContent>

                <TabsContent value="analytics">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Analytics</h2>
                        <p className="text-muted-foreground text-sm">
                            Insights on attendance trends, revenue performance, and event engagement.
                        </p>
                    </Card>
                </TabsContent>

                <TabsContent value="media">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Media</h2>
                        <p className="text-muted-foreground text-sm">
                            View and upload event photos and videos to the gallery.
                        </p>
                    </Card>
                </TabsContent>

                <TabsContent value="chat">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Chat / Updates</h2>
                        <p className="text-muted-foreground text-sm">
                            Real-time communication between organizers, staff, and providers.
                        </p>
                    </Card>
                </TabsContent>

                <TabsContent value="bidding">
                    <Card className="bg-card/40 border border-border shadow-lg p-6">
                        <h2 className="text-xl font-semibold mb-3 text-foreground">Bidding</h2>
                        <p className="text-muted-foreground text-sm">
                            Providers can submit their bids for services. Admins and organizers can accept or reject offers.
                        </p>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    )
}

export default EventId
