"use client";

import { Bell, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Topbar({ toggleSidebar }: { toggleSidebar?: () => void }) {
    // const [darkMode, setDarkMode] = useState(false);

    // const toggleTheme = () => {
    //     document.documentElement.classList.toggle("dark");
    //     setDarkMode(!darkMode);
    // };

    return (
        <header className="flex items-center justify-between px-6 py-3 bg-linear-to-r from-primary/40 to-accent/30 backdrop-blur-md border-b border-border shadow-md">
            <div className="flex items-center gap-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={toggleSidebar}
                    className="lg:hidden"
                >
                    <Menu className="h-5 w-5 text-foreground" />
                </Button>
                <h1 className="text-lg font-semibold text-foreground">Admin Dashboard</h1>
            </div>

            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon">
                    <Bell className="h-5 w-5 text-foreground" />
                </Button>
            </div>
        </header>
    );
}
