import type { Role } from "../types";

export const roles: Record<Role, string[]> = {
  admin: ["create_user", "delete_user", "manage_users"],
  organizer: ["manage_events", "create_user"],
  staff: ["view_events"],
};
