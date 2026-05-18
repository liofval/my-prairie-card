export interface SocialLink {
  platform: string;
  url: string;
  label: string;
}

export interface ContentCard {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  linkUrl?: string;
}

export interface ProfileTheme {
  id: string;
  name: string;
  bg: string;
  surface: string;
  text: string;
  subtext: string;
  accent: string;
  cardBg: string;
  cardText: string;
  isDark: boolean;
}

export interface Profile {
  id: string;
  username: string;
  displayName: string;
  tagline: string;
  bio: string;
  avatarUrl: string;
  email: string;
  phone: string;
  website: string;
  company: string;
  jobTitle: string;
  socialLinks: SocialLink[];
  contentCards: ContentCard[];
  themeId: string;
  customTheme?: Partial<ProfileTheme>;
  createdAt: string;
  updatedAt: string;
}
