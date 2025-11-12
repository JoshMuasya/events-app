"use client";

import { Button } from "@/components/ui/button";
import {
  Users,
  UserCheck,
  Briefcase,
  Calendar,
  TrendingUp,
  Activity,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { useEffect, useState } from "react";

// Mock data
const userGrowth = [
  { name: "Mon", users: 120 },
  { name: "Tue", users: 200 },
  { name: "Wed", users: 180 },
  { name: "Thu", users: 300 },
  { name: "Fri", users: 250 },
];

const events = [
  { id: 1, title: "Tech Expo 2025", date: "Sept 15", attendees: 500, revenue: "$12,000", status: "Upcoming" },
  { id: 2, title: "Startup Pitch Night", date: "Sept 22", attendees: 320, revenue: "$7,800", status: "Upcoming" },
  { id: 3, title: "Music Festival", date: "Sept 1", attendees: 2000, revenue: "$45,000", status: "Past" },
];

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => res.json())
      .then((data) => {
        setUser(data.user);
        setLoading(false);
      });
  }, []);

  console.log("User", user)
  
  return (
    <div className="p-6 space-y-6 bg-linear-to-br from-primary via-accent/70 to-accent/70">
      {/* ---- Top Stats ---- */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Pending Users"
          value="8"
          icon={<Users className="h-5 w-5 text-accent" />}
          link="/dashboard/users"
        />
        <StatCard
          title="Pending Providers"
          value="3"
          icon={<Briefcase className="h-5 w-5 text-accent" />}
          link=""
        />
        <StatCard
          title="Upcoming Events"
          value="2"
          icon={<Calendar className="h-5 w-5 text-secondary-foreground" />}
          link="/dashboard/events"
        />
        <StatCard
          title="Total Revenue"
          value="$64,800"
          icon={<TrendingUp className="h-5 w-5 text-green-500" />}
          link=""
        />
      </div>

      {/* ---- User Management ---- */}
      <Link href="/dashboard/users">
        <Card className="bg-secondary/10 dark:bg-card/30 backdrop-blur-md shadow-lg shadow-accent/30 border-0">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-semibold">User Management</CardTitle>
            <UserCheck className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
              <div>
                <p className="font-medium text-foreground">Pending Requests</p>
                <ul className="text-base text-muted-foreground mt-2 space-y-1">
                  <li>John Doe – Organizer
                    <Button
                      size="sm"
                      className="ml-2 hover:bg-accent"
                    >
                      Approve
                    </Button>
                  </li>
                  <li>Jane Smith – Staff
                    <Button
                      size="sm"
                      className="ml-2 hover:bg-accent"
                    >
                      Approve
                    </Button>
                  </li>
                </ul>
              </div>
              <div>
                <p className="font-medium text-foreground">Active Roles</p>
                <p className="text-sm text-muted-foreground mt-1">
                  Organizers: 25 | Staff: 15 | Attendees: 1,234
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* ---- Providers ---- */}
      <Card className="bg-secondary/10 dark:bg-card/30 backdrop-blur-md border-0 shadow-lg shadow-accent/30">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Providers</CardTitle>
          <Briefcase className="h-5 w-5 text-accent" />
        </CardHeader>
        <CardContent>
          <p className="font-medium text-foreground">Pending Approvals</p>
          <ul className="text-sm text-muted-foreground mt-2 space-y-1">
            <li>VenueX
              <Button
                size="sm"
                className="ml-2 hover:bg-accent"
              >
                Approve
              </Button>
            </li>
            <li>Foodies Catering
              <Button
                size="sm"
                className="ml-2 hover:bg-accent"
              >
                Approve
              </Button>
            </li>
          </ul>
        </CardContent>
      </Card>

      {/* ---- Events Overview ---- */}
      <Link
        href="/dashboard/events">
        <Card className="bg-secondary/10 dark:bg-card/30 backdrop-blur-md border-0 shadow-lg shadow-accent/30">
          <CardHeader className="flex flex-row items-center justify-between">
            <Link
              className="w-full flex flex-row items-center justify-between"
              href="/dashboard/events"
            >
              <CardTitle className="text-lg font-semibold">Events Overview</CardTitle>
              <Calendar className="h-5 w-5 text-secondary-foreground" />
            </Link>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3" >
              {events.map((event) => (
                <div
                  key={event.id}
                  className="rounded-xl p-4 bg-card border border-border flex flex-col justify-between shadow-md shadow-accent/50"
                >
                  <div>
                    <h3 className="font-semibold text-foreground">{event.title}</h3>
                    <p className="text-xs text-muted-foreground">{event.date}</p>
                    <p className="mt-2 text-sm">Attendees: {event.attendees}</p>
                    <p className="text-sm">Revenue: {event.revenue}</p>
                  </div>
                  <Button size="sm" className="mt-3 hover:bg-accent">Manage</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* ---- Attendee Management ---- */}
      <Link
        href=""
      >
        <Card className="bg-secondary/10 dark:bg-card/30 backdrop-blur-md border-0 shadow-lg shadow-accent/30 mt-5">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold">Attendee Management</CardTitle>
            <Users className="h-5 w-5 text-accent" />
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm text-left">
                <thead>
                  <tr className="border-b border-border text-muted-foreground">
                    <th className="p-2">Event</th>
                    <th className="p-2">Attendee</th>
                    <th className="p-2">Type</th>
                    <th className="p-2">Payment</th>
                    <th className="p-2">Check-In</th>
                    <th className="p-2 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { event: "Tech Expo 2025", name: "Alice M.", type: "VIP", payment: "Paid", checkIn: "Yes" },
                    { event: "Startup Pitch Night", name: "John K.", type: "Regular", payment: "Pending", checkIn: "No" },
                  ].map((attendee, i) => (
                    <tr key={i} className="border-b border-border/40">
                      <td className="p-2">{attendee.event}</td>
                      <td className="p-2">{attendee.name}</td>
                      <td className="p-2">{attendee.type}</td>
                      <td className="p-2">{attendee.payment}</td>
                      <td className="p-2">{attendee.checkIn}</td>
                      <td className="p-2 text-right">
                        <Button size="sm" className="hover:bg-accent mr-2">View</Button>
                        <Button size="sm" variant="destructive">Remove</Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-4 flex justify-end">
              <Button className="hover:bg-accent">Export CSV</Button>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* ---- Event Analytics ---- */}
      <Card className="bg-secondary/10 dark:bg-card/30 backdrop-blur-md border-0 shadow-lg shadow-accent/30 mt-5">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-semibold">Event Analytics</CardTitle>
          <TrendingUp className="h-5 w-5 text-accent" />
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-card rounded-xl shadow">
              <h3 className="font-semibold text-foreground">Total RSVPs</h3>
              <p className="text-2xl font-bold text-accent">1,540</p>
            </div>
            <div className="p-4 bg-card rounded-xl shadow">
              <h3 className="font-semibold text-foreground">Tickets Sold</h3>
              <p className="text-2xl font-bold text-accent">820</p>
            </div>
            <div className="p-4 bg-card rounded-xl shadow">
              <h3 className="font-semibold text-foreground">Revenue</h3>
              <p className="text-2xl font-bold text-green-400">$35,600</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={250} className="mt-4">
            <LineChart data={[
              { name: "Week 1", tickets: 120, rsvps: 300 },
              { name: "Week 2", tickets: 200, rsvps: 450 },
              { name: "Week 3", tickets: 160, rsvps: 400 },
              { name: "Week 4", tickets: 240, rsvps: 480 },
            ]}>
              <XAxis dataKey="name" stroke="hsl(220 10% 50%)" />
              <YAxis stroke="hsl(220 10% 50%)" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(220 27% 8%)",
                  border: "1px solid hsl(220 27% 15%)",
                  borderRadius: "0.75rem",
                  color: "white",
                }}
              />
              <Line type="monotone" dataKey="tickets" stroke="#FFD700" strokeWidth={2} />
              <Line type="monotone" dataKey="rsvps" stroke="#6A0DAD" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

    </div>
  );
}

function StatCard({ title, value, icon, link }: { title: string; link: string; value: string; icon: React.ReactNode }) {
  return (
    <Link
      href={link}
    >
      <Card className="bg-secondary/70 dark:bg-card/30 backdrop-blur-md border shadow-lg shadow-accent/50 hover:scale-[1.02] transition-transform duration-300">
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium text-foreground">{title}</CardTitle>
          {icon}
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-foreground">{value}</div>
        </CardContent>
      </Card>
    </Link>
  );
}
