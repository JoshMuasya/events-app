"use client";
import React, { useState } from "react";
import { Card, CardHeader, CardContent, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TicketQRData } from "@/lib/types/types";

export default function CheckInPage() {
    const [scannedData, setScannedData] = useState<TicketQRData | null>(null);
    const [status, setStatus] = useState<string>("");

    const handleScan = (data: string) => {
        console.log("Scanned data:", data);
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen space-y-4 p-6">
            <Card className="w-full max-w-md bg-secondary/20 backdrop-blur-md">
                <CardHeader>
                    <CardTitle className="text-center">🎫 Event Check-In</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    {/* <QrReader
                        onResult={(result) => result?.text && handleScan(result.text)}
                        constraints={{ facingMode: "environment" }}
                        containerStyle={{ width: "100%" }}
                    /> */}
                    {scannedData && (
                        <div className="text-sm">
                            <p><b>Name:</b> {scannedData.name}</p>
                            <p><b>Event ID:</b> {scannedData.eventId}</p>
                        </div>
                    )}
                    {status && <p className="text-accent text-center">{status}</p>}
                    <Button onClick={() => window.location.reload()} className="w-full bg-accent">
                        Reset Scanner
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
