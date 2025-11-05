import { UserFormData } from "../schemas/userSchema";

export type User = {
  uid: string;
  name?: string;
  email: string;
  photoURL?: string;
  role?: "admin" | "organizer" | "staff" | "attendee";
};

export type AuthContextType = {
  user: User | null;
  loading: boolean;
  signUp: (data: { name: string; email: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  signIn: (data: { email: string; password: string }) => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<{ success: boolean; error?: string }>;
  refreshUser: () => Promise<void>;
};

export type UserProps = {
    users: UserFormData[];
    onDelete: (id: string) => void;
    onSave: (user: UserFormData) => void;
};

export interface TicketQRData {
  ticketId: string;
  eventId: string;
  name: string;
  phone: string;
}

export interface TicketEvent {
    id: string;
    title: string;
    date: string;
    price: number;
    location: string;
    bannerUrl?: string;
}

export interface EventData {
    title: string;
    price: number;
    date: string;
    requiresTicket: boolean;
}