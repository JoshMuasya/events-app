"use client";

import {
    Card,
    CardHeader,
    CardTitle,
    CardContent,
} from "@/components/ui/card";
import { TrendingUp } from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

export default function EventAnalytics({ eventId }: { eventId: string }) {
    const data = [
        { name: "Week 1", tickets: 120, rsvps: 300 },
        { name: "Week 2", tickets: 200, rsvps: 450 },
        { name: "Week 3", tickets: 160, rsvps: 400 },
        { name: "Week 4", tickets: 240, rsvps: 480 },
    ];

    return (
        <Card className="backdrop-blur-md border border-border shadow-md shadow-accent/30 rounded-lg mt-6 min-h-screen bg-accent/30">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-accent" />
                    Event Analytics
                </CardTitle>
            </CardHeader>

            <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                    <div className="p-4 bg-muted/40 border rounded-md">
                        <h3 className="font-semibold text-foreground">Total RSVPs</h3>
                        <p className="text-2xl font-bold text-accent">540</p>
                    </div>
                    <div className="p-4 bg-muted/40 border rounded-md">
                        <h3 className="font-semibold text-foreground">Tickets Sold</h3>
                        <p className="text-2xl font-bold text-accent">320</p>
                    </div>
                    <div className="p-4 bg-muted/40 border rounded-md">
                        <h3 className="font-semibold text-foreground">Revenue</h3>
                        <p className="text-2xl font-bold text-green-400">$8,700</p>
                    </div>
                </div>

                <div className="w-full h-[250px] rounded-md border bg-card/60 p-3">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <XAxis dataKey="name" stroke="hsl(220 10% 50%)" />
                            <YAxis stroke="hsl(220 10% 50%)" />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: "hsl(220 27% 8%)",
                                    border: "1px solid hsl(220 27% 15%)",
                                    borderRadius: "0.75rem",
                                    color: "white",
                                }}
                            />
                            <Line
                                type="monotone"
                                dataKey="tickets"
                                stroke="#FFD700"
                                strokeWidth={2}
                            />
                            <Line
                                type="monotone"
                                dataKey="rsvps"
                                stroke="#6A0DAD"
                                strokeWidth={2}
                            />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    );
}
