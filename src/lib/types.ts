// ─────────────────────────────────────────────────────────────────
//  Shared TypeScript types
// ─────────────────────────────────────────────────────────────────

export interface ContactFormData {
  name:        string;
  phone:       string;
  email:       string;
  service:     string;
  message:     string;
  honeypot?:   string; // bot trap — must be empty
}

export interface Lead {
  id?:         string;
  created_at?: string;
  name:        string;
  phone:       string;
  email:       string;
  service:     string;
  message:     string;
  status?:     "new" | "contacted" | "booked" | "completed" | "archived";
  ip_address?: string;
  user_agent?: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message: string;
  data?:   T;
  errors?: Record<string, string[]>;
}

export interface GalleryItem {
  id:        number;
  title:     string;
  service:   string;
  before:    string;
  after:     string;
  location?: string;
}
