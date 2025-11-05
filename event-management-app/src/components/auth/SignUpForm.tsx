"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { SignUpInput, signUpSchema } from "@/lib/schemas/authSchemas";
import { zodResolver } from "@hookform/resolvers/zod";

export default function SignUpForm() {
  const [submitting, setSubmitting] = useState(false);

  const form = useForm<SignUpInput>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  });

  const onSubmit = async (values: SignUpInput) => {
    setSubmitting(true);
    setSubmitting(false);
    
  };

  return (
    <Card className="max-w-md mx-auto border-2 border-[#FFD700]">
      <CardHeader>
        <CardTitle>Create an account</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label className="mb-2">Name</Label>
            <Input {...form.register("name")} />
            {form.formState.errors.name && <p className="text-sm text-destructive mt-1">{form.formState.errors.name.message}</p>}
          </div>

          <div>
            <Label className="mb-2">Email</Label>
            <Input {...form.register("email")} type="email" />
            {form.formState.errors.email && <p className="text-sm text-destructive mt-1">{form.formState.errors.email.message}</p>}
          </div>

          <div>
            <Label className="mb-2">Password</Label>
            <Input {...form.register("password")} type="password" />
            {form.formState.errors.password && <p className="text-sm text-destructive mt-1">{form.formState.errors.password.message}</p>}
          </div>

          <div>
            <Label className="mb-2">Confirm Password</Label>
            <Input {...form.register("confirmPassword")} type="password" />
            {form.formState.errors.confirmPassword && <p className="text-sm text-destructive mt-1">{form.formState.errors.confirmPassword.message}</p>}
          </div>

          <Button type="submit" disabled={submitting} className="w-full">
            {submitting ? "Creating..." : "Create account"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
