"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { UserFormData } from "@/lib/schemas/userSchema";
import UserTable from "@/components/Dashboard/UserTable";
import UserDialog from "@/components/Dashboard/UserDialog";

export default function UsersPage() {
    const [users, setUsers] = useState<UserFormData[]>([
        { id: "1", name: "Joshua Muasya", email: "joshua@example.com", role: "admin", phone: "0712345678" },
    ]);

    const [open, setOpen] = useState(false);

    const handleSave = (user: UserFormData) => {
        if (user.id) {
            setUsers((prev) => prev.map((u) => (u.id === user.id ? { ...u, ...user } : u)));
        } else {
            setUsers((prev) => [...prev, { ...user, id: Date.now().toString() }]);
        }
    };

    const handleDelete = (id: string) => {
        setUsers((prev) => prev.filter((u) => u.id !== id));
    };

    return (
        <div className="p-6 space-y-6 bg-accent/30 min-h-screen">
            <div className="flex justify-between items-center">
                <h1 className="text-2xl font-semibold">Users</h1>
                <Button
                    onClick={() => setOpen(true)}
                    className="hover:bg-accent"
                >
                    Add User
                </Button>
            </div>

            <UserTable users={users} onDelete={handleDelete} onSave={handleSave} />

            <UserDialog open={open} onOpenChange={setOpen} onSave={handleSave} />
        </div>
    );
}
