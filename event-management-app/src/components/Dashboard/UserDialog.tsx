"use client";
import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Select, SelectTrigger, SelectContent, SelectItem, SelectValue } from "@/components/ui/select";
import { UserFormData, userSchema } from "@/lib/schemas/userSchema";

type Props = {
    user?: UserFormData;
    open: boolean;
    onOpenChange: (open: boolean) => void;
    onSave: (user: UserFormData) => void;
};

export default function UserDialog({ user, open, onOpenChange, onSave }: Props) {
    const form = useForm<UserFormData>({
        resolver: zodResolver(userSchema),
        defaultValues: user || {
            name: "",
            email: "",
            role: "staff",
            phone: "",
            photoURL: "",
        },
    });

    const handleSubmit = (values: UserFormData) => {
        onSave({ ...user, ...values });
        onOpenChange(false);
    };

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent
                className="
                    bg-linear-to-br from-primary via-accent to-accent
                    backdrop-blur-xl
                    border border-white/30
                    shadow-2xl
                    rounded-2xl
                    text-white
                    p-6
                "
            >
                <DialogHeader>
                    <DialogTitle>{user ? "Edit User" : "Add User"}</DialogTitle>
                </DialogHeader>

                <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3">
                    <div>
                        <Label className="mb-3">Name</Label>
                        <Input {...form.register("name")} />
                        {form.formState.errors.name && (
                            <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>
                        )}
                    </div>

                    <div>
                        <Label className="mb-3">Email</Label>
                        <Input {...form.register("email")} />
                        {form.formState.errors.email && (
                            <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>
                        )}
                    </div>

                    <div>
                        <Label className="mb-3">Role</Label>
                        <Select
                            onValueChange={(val: "admin" | "organizer" | "staff" | "attendee") => form.setValue("role", val)}
                            defaultValue={form.watch("role")}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Select role" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="admin">Admin</SelectItem>
                                <SelectItem value="organizer">Organizer</SelectItem>
                                <SelectItem value="staff">Staff</SelectItem>
                                <SelectItem value="attendee">Attendee</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <div>
                        <Label className="mb-3">Phone</Label>
                        <Input {...form.register("phone")} />
                    </div>

                    <DialogFooter>
                        <Button type="submit" className="w-full">
                            Save
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    );
}
