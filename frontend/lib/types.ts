export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface SiteSettings {
  name_ne: string;
  name_en: string;
  tagline_ne: string;
  tagline_en: string;
  logo: string | null;
  hero_image: string | null;
  intro_image: string | null;
  intro_ne: string;
  intro_en: string;
  address_ne: string;
  address_en: string;
  phone: string;
  email: string;
  office_hours_ne: string;
  office_hours_en: string;
  map_latitude: string | null;
  map_longitude: string | null;
  map_embed_url: string;
  facebook_url: string;
  youtube_url: string;
  footer_text_ne: string;
  footer_text_en: string;
  meta_description_ne: string;
  meta_description_en: string;
  has_sample_content: boolean;
}

export interface AboutPage {
  formed_year_bs: number;
  image: string | null;
  history_ne: string;
  history_en: string;
}

export interface Objective {
  text_ne: string;
  text_en: string;
  order: number;
}

export interface HistoryMilestone {
  year_bs: number;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
}

export interface AboutResponse {
  page: AboutPage;
  objectives: Objective[];
  milestones: HistoryMilestone[];
}

export interface CommitteeMember {
  id: number;
  name_ne: string;
  name_en: string;
  position_ne: string;
  position_en: string;
  photo: string | null;
  tenure_start: string | null;
  tenure_start_bs: string | null;
  tenure_end: string | null;
  tenure_end_bs: string | null;
  bio_ne: string;
  bio_en: string;
  display_order: number;
  is_current: boolean;
}

export interface Activity {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  category: "social" | "religious" | "development" | "other";
  summary_ne: string;
  summary_en: string;
  body_ne?: string;
  body_en?: string;
  image: string | null;
  is_featured: boolean;
  display_order: number;
}

export interface EventItem {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  description_ne?: string;
  description_en?: string;
  start_date: string;
  start_date_bs: string | null;
  end_date: string | null;
  end_date_bs: string | null;
  venue_ne: string;
  venue_en: string;
  image: string | null;
  is_featured: boolean;
  is_navadurga: boolean;
  is_upcoming: boolean;
}

export interface NoticeAttachment {
  id: number;
  file: string;
  label_ne: string;
  label_en: string;
  size_bytes: number | null;
}

export interface Notice {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  category: "notice" | "news";
  body_ne?: string;
  body_en?: string;
  published_date: string;
  published_date_bs: string | null;
  is_pinned: boolean;
  attachments: NoticeAttachment[];
}

export interface Photo {
  id: number;
  image: string;
  caption_ne: string;
  caption_en: string;
  order: number;
}

export interface Album {
  id: number;
  slug: string;
  title_ne: string;
  title_en: string;
  description_ne?: string;
  description_en?: string;
  cover: string | null;
  cover_image: string | null;
  event: number | null;
  date: string | null;
  date_bs: string | null;
  photo_count: number;
  photos?: Photo[];
}

export interface TransparencyDocument {
  id: number;
  doc_type: "annual" | "financial";
  fiscal_year: string;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
  file: string;
  size_bytes: number | null;
  published_date: string;
  published_date_bs: string | null;
}

export interface DonationSummary {
  id: number;
  fiscal_year: string;
  title_ne: string;
  title_en: string;
  description_ne: string;
  description_en: string;
  total_amount: string | null;
  file: string | null;
}

export interface Deity {
  id: number;
  name_ne: string;
  name_en: string;
  description_ne: string;
  description_en: string;
  image: string | null;
  order: number;
}

export interface TempleInfo {
  history_ne: string;
  history_en: string;
  image: string | null;
  visiting_info_ne: string;
  visiting_info_en: string;
  darshan_hours_ne: string;
  darshan_hours_en: string;
  etiquette_ne: string;
  etiquette_en: string;
}

export interface TempleResponse {
  temple: TempleInfo;
  deities: Deity[];
}

export interface HomeResponse {
  settings: SiteSettings;
  latest_notices: Notice[];
  upcoming_events: EventItem[];
  featured_activities: Activity[];
  recent_albums: Album[];
  navadurga_event: EventItem | null;
}

export interface SitemapEntry {
  slug: string;
  updated_at: string;
}

export interface SitemapResponse {
  activities: SitemapEntry[];
  events: SitemapEntry[];
  notices: SitemapEntry[];
  albums: SitemapEntry[];
}
