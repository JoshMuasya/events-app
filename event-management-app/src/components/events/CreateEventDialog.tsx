"use client";

import React from "react";
import { useForm, type Resolver } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

// 🧠 Zod Schema
const eventSchema = z.object({
  title: z.string().min(3, "Event title is required"),
  description: z.string().min(10, "Please enter a short description"),
  date: z.string().nonempty("Date is required"),
  time: z.string().nonempty("Time is required"),
  venue: z.string().min(3, "Venue name is required"),
  category: z.string().optional(),
  maxAttendees: z.coerce.number().min(1, "At least 1 attendee allowed"),
  price: z.coerce.number().optional(),
});

type EventFormData = z.infer<typeof eventSchema>;

export default function CreateEventDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<EventFormData>({
    resolver: zodResolver(eventSchema) as Resolver<EventFormData>,
  });

  const onSubmit = (data: EventFormData) => {
    console.log("Event Created:", data);
    reset();
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-linear-to-br from-secondary/60 via-accent/40 to-accent/40 backdrop-blur-lg border border-border shadow-lg shadow-accent/30 text-foreground rounded-2xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-xl font-semibold text-center text-foreground">
            Create New Event
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-2">
          {/* Title */}
          <div>
            <Label htmlFor="title" className="mb-3">Event Title</Label>
            <Input
              id="title"
              placeholder="Enter event name"
              {...register("title")}
              className="bg-background/50 border-border text-foreground"
            />
            {errors.title && (
              <p className="text-red-400 text-sm mt-1">
                {errors.title.message}
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description" className="mb-3">Description</Label>
            <Textarea
              id="description"
              placeholder="Briefly describe your event..."
              {...register("description")}
              className="bg-background/50 border-border text-foreground"
            />
            {errors.description && (
              <p className="text-red-400 text-sm mt-1">
                {errors.description.message}
              </p>
            )}
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="date" className="mb-3">Date</Label>
              <Input
                type="date"
                id="date"
                {...register("date")}
                className="bg-background/50 border-border text-foreground"
              />
              {errors.date && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.date.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="time" className="mb-3">Time</Label>
              <Input
                type="time"
                id="time"
                {...register("time")}
                className="bg-background/50 border-border text-foreground"
              />
              {errors.time && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.time.message}
                </p>
              )}
            </div>
          </div>

          {/* Venue */}
          <div>
            <Label htmlFor="venue" className="mb-3">Venue</Label>
            <Input
              id="venue"
              placeholder="Enter event venue"
              {...register("venue")}
              className="bg-background/50 border-border text-foreground"
            />
            {errors.venue && (
              <p className="text-red-400 text-sm mt-1">
                {errors.venue.message}
              </p>
            )}
          </div>

          {/* Category & Max Attendees */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label htmlFor="category" className="mb-3">Category</Label>
              <Input
                id="category"
                placeholder="Optional"
                {...register("category")}
                className="bg-background/50 border-border text-foreground"
              />
            </div>

            <div>
              <Label htmlFor="maxAttendees" className="mb-3">Max Attendees</Label>
              <Input
                type="number"
                id="maxAttendees"
                {...register("maxAttendees")}
                className="bg-background/50 border-border text-foreground"
              />
              {errors.maxAttendees && (
                <p className="text-red-400 text-sm mt-1">
                  {errors.maxAttendees.message}
                </p>
              )}
            </div>
          </div>

          {/* Price */}
          <div>
            <Label htmlFor="price" className="mb-3">Ticket Price (optional)</Label>
            <Input
              type="number"
              id="price"
              placeholder="0 for free event"
              {...register("price")}
              className="bg-background/50 border-border text-foreground"
            />
          </div>

          {/* Footer */}
          <DialogFooter className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              className="hover:bg-muted/20"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="bg-accent hover:bg-accent/80 text-white"
            >
              Create Event
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
