export type AppointmentStatus = "pending" | "confirmed" | "completed" | "cancelled";

export interface Appointment {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  service: string;
  message: string | null;
  preferred_date: string | null;
  preferred_time: string | null;
  status: AppointmentStatus;
  source: string;
  created_at: string;
  updated_at: string;
}

export interface Message {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  subject: string | null;
  body: string;
  is_read: boolean;
  created_at: string;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  icon: string;
  price_from: number | null;
  is_featured: boolean;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string | null;
  photo_url: string | null;
  credentials: string | null;
  sort_order: number;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface ClinicSettings {
  id: boolean;
  clinic_name: string;
  phone: string;
  whatsapp_link: string;
  email: string;
  address_line1: string;
  address_line2: string;
  hours_weekday: string;
  hours_saturday: string;
  hours_sunday: string;
  dark_mode_default: boolean;
  updated_at: string;
}

export interface Profile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  created_at: string;
}

// Minimal hand-written Database type (mirrors supabase/migrations/*.sql).
// If you install the Supabase CLI, you can replace this with a generated
// version via: `supabase gen types typescript --local > lib/supabase/types.ts`
export interface Database {
  public: {
    Tables: {
      appointments: {
        Row: Appointment;
        Insert: Partial<Appointment> &
          Pick<Appointment, "first_name" | "last_name" | "email" | "service">;
        Update: Partial<Appointment>;
      };
      messages: {
        Row: Message;
        Insert: Partial<Message> & Pick<Message, "name" | "email" | "body">;
        Update: Partial<Message>;
      };
      services: {
        Row: Service;
        Insert: Partial<Service> &
          Pick<Service, "title" | "slug" | "description">;
        Update: Partial<Service>;
      };
      team_members: {
        Row: TeamMember;
        Insert: Partial<TeamMember> & Pick<TeamMember, "name" | "role">;
        Update: Partial<TeamMember>;
      };
      clinic_settings: {
        Row: ClinicSettings;
        Insert: Partial<ClinicSettings>;
        Update: Partial<ClinicSettings>;
      };
      profiles: {
        Row: Profile;
        Insert: Partial<Profile> & Pick<Profile, "id">;
        Update: Partial<Profile>;
      };
    };
  };
}
