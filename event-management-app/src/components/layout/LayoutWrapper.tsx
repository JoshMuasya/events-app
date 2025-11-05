"use client";
import { useState } from "react";
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Sidebar */}
            <div className={`transition-all duration-300 ${isSidebarOpen ? "w-64" : "w-0"}`}>
                <Sidebar />
            </div>

            {/* Main content area */}
            <div className="flex flex-col flex-1 overflow-y-auto">
                <Topbar toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
                <main className="flex-1 p-6 bg-background/90 text-foreground">
                    {children}
                </main>
            </div>
        </div>
    );
}
