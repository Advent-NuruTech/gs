export type ServeApplicationStatus = "pending" | "accepted" | "declined";

export interface ServeApplication {
  id: string;
  full_name: string;
  email: string;
  phone: string;
  country: string;
  city: string;
  church: string;
  motivation: string;
  status: ServeApplicationStatus;
  admin_notes: string;
  created_at: string;
  updated_at: string;
}

export interface ServeTimetableEntry {
  id: string;
  study_number: number;
  title: string;
  description: string;
  session_date: string | null;
  start_time: string | null;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export interface ServePillarEntry {
  id: string;
  pillar_number: number;
  title: string;
  description: string;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export type ServeTeamSocialPlatform =
  | "website"
  | "instagram"
  | "facebook"
  | "youtube"
  | "linkedin"
  | "x"
  | "tiktok"
  | "whatsapp";

export type ServeTeamSocialLinks = Partial<Record<ServeTeamSocialPlatform, string>>;

export interface ServeTeamGalleryImage {
  id: string;
  team_member_id: string;
  image_url: string;
  caption: string;
  sort_order: number;
  created_at: string;
}

export interface ServeTeamMember {
  id: string;
  name: string;
  role: string;
  description: string;
  profile_image_url: string;
  social_links: ServeTeamSocialLinks;
  sort_order: number;
  published: boolean;
  created_at: string;
  updated_at: string;
  gallery: ServeTeamGalleryImage[];
}
