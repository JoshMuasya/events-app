"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Users, Calendar, Briefcase, BarChart3, Settings } from "lucide-react";
import { motion } from "framer-motion";

const navItems = [
    { name: "Dashboard", href: "/dashboard", icon: <Home /> },
    { name: "Users", href: "/dashboard/users", icon: <Users /> },
    { name: "Events", href: "/dashboard/events", icon: <Calendar /> },
    { name: "Providers", href: "/dashboard/providers", icon: <Briefcase /> },
    { name: "Analytics", href: "/dashboard/analytics", icon: <BarChart3 /> },
    { name: "Settings", href: "/dashboard/settings", icon: <Settings /> },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <motion.aside
            initial={{ x: -250 }}
            animate={{ x: 0 }}
            transition={{ type: "spring", stiffness: 80 }}
            className="w-64 min-h-screen bg-linear-to-b from-accent/80 to-background border-r border-border backdrop-blur-md p-4 flex flex-col"
        >
            <h2 className="text-2xl font-bold mb-8 text-primary">Luxe Admin</h2>
            <nav className="flex flex-col space-y-2">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm transition-all ${isActive
                                    ? "bg-primary/30 text-primary-foreground font-semibold"
                                    : "text-muted-foreground hover:bg-accent/20 hover:text-foreground"
                                }`}
                        >
                            <span className="text-accent">{item.icon}</span>
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="mt-auto text-xs text-muted-foreground text-center pt-8 border-t border-border/50">
                © 2025 Twilight Luxe Creations
            </div>
        </motion.aside>
    );
}
