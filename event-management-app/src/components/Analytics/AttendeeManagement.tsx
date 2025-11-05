"use client";

import React, { useState } from "react";
import {
    Table,
    TableHeader,
    TableRow,
    TableHead,
    TableBody,
    TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
    MoreHorizontal,
    Eye,
    Trash,
    Users,
} from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function AttendeeManagement({ eventId }: { eventId: string }) {
    const attendees = [
        { name: "Alice M.", type: "VIP", payment: "Paid", checkIn: "Yes" },
        { name: "John K.", type: "Regular", payment: "Pending", checkIn: "No" },
    ];

    return (
        <Card className="backdrop-blur-md border border-border shadow-md shadow-accent/30 rounded-lg min-h-screen bg-accent/30">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="text-lg font-semibold text-foreground">
                    <div className="flex items-center gap-2">
                        <Users className="w-5 h-5 text-accent" />
                        Attendee Management
                    </div>
                </CardTitle>
            </CardHeader>

            <CardContent>
                <div className="w-full overflow-x-auto rounded-md border">
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Name</TableHead>
                                <TableHead>Ticket Type</TableHead>
                                <TableHead>Payment</TableHead>
                                <TableHead>Check-In</TableHead>
                                <TableHead></TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {attendees.length === 0 && (
                                <TableRow>
                                    <TableCell
                                        colSpan={5}
                                        className="text-center text-muted-foreground py-6"
                                    >
                                        No attendees found
                                    </TableCell>
                                </TableRow>
                            )}

                            {attendees.map((a, i) => (
                                <TableRow key={i}>
                                    <TableCell>{a.name}</TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={
                                                a.type === "VIP"
                                                    ? "default"
                                                    : a.type === "Regular"
                                                        ? "secondary"
                                                        : "outline"
                                            }
                                        >
                                            {a.type}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={a.payment === "Paid" ? "default" : "outline"}
                                        >
                                            {a.payment}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge
                                            variant={a.checkIn === "Yes" ? "secondary" : "outline"}
                                        >
                                            {a.checkIn}
                                        </Badge>
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" size="icon">
                                                    <MoreHorizontal className="w-4 h-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuItem>
                                                    <Eye className="mr-2 w-4 h-4" /> View Details
                                                </DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive">
                                                    <Trash className="mr-2 w-4 h-4" /> Remove
                                                </DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
                <div className="mt-4 flex justify-end">
                    <Button className="hover:bg-accent">Export CSV</Button>
                </div>
            </CardContent>
        </Card>
    );
}
