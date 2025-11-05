"use client";

import React, { useState } from "react";
import {
    Table, TableHeader, TableRow, TableHead, TableBody, TableCell,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, Edit, Trash } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import UserDialog from "./UserDialog";
import { UserFormData } from "@/lib/schemas/userSchema";
import { UserProps } from "@/lib/types/types";

export default function UserTable({ users, onDelete, onSave }: UserProps) {
    const [editingUser, setEditingUser] = useState<UserFormData | null>(null);

    return (
        <div className="w-full overflow-x-auto rounded-md border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Role</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead></TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {users.length === 0 && (
                        <TableRow>
                            <TableCell colSpan={5} className="text-center text-gray-500 py-6">
                                No users found
                            </TableCell>
                        </TableRow>
                    )}
                    {users.map((user) => (
                        <TableRow key={user.id}>
                            <TableCell>{user.name}</TableCell>
                            <TableCell>{user.email}</TableCell>
                            <TableCell>
                                <Badge
                                    variant={
                                        user.role === "admin"
                                            ? "default"
                                            : user.role === "organizer"
                                                ? "secondary"
                                                : "outline"
                                    }
                                >
                                    {user.role}
                                </Badge>
                            </TableCell>
                            <TableCell>{user.phone || "-"}</TableCell>
                            <TableCell className="text-right">
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">
                                        <DropdownMenuItem onClick={() => setEditingUser(user)}>
                                            <Edit className="mr-2 w-4 h-4" /> Edit
                                        </DropdownMenuItem>
                                        <DropdownMenuItem
                                            className="text-destructive"
                                            onClick={() => user.id && onDelete(user.id)}
                                        >
                                            <Trash className="mr-2 w-4 h-4" /> Delete
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            {editingUser && (
                <UserDialog
                    user={editingUser}
                    open={!!editingUser}
                    onOpenChange={() => setEditingUser(null)}
                    onSave={onSave}
                />
            )}
        </div>
    );
}
