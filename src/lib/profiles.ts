import { getDb, initDb } from "./db";
import { Profile } from "./types";

interface ProfileRow {
  id: string;
  username: string;
  display_name: string;
  tagline: string;
  bio: string;
  avatar_url: string;
  email: string;
  phone: string;
  website: string;
  company: string;
  job_title: string;
  social_links: string;
  content_cards: string;
  theme_id: string;
  custom_theme: string | null;
  created_at: string;
  updated_at: string;
}

function rowToProfile(row: ProfileRow): Profile {
  return {
    id: row.id,
    username: row.username,
    displayName: row.display_name,
    tagline: row.tagline || "",
    bio: row.bio || "",
    avatarUrl: row.avatar_url || "",
    email: row.email || "",
    phone: row.phone || "",
    website: row.website || "",
    company: row.company || "",
    jobTitle: row.job_title || "",
    socialLinks: typeof row.social_links === "string" ? JSON.parse(row.social_links) : row.social_links || [],
    contentCards: typeof row.content_cards === "string" ? JSON.parse(row.content_cards) : row.content_cards || [],
    themeId: row.theme_id || "dark",
    customTheme: row.custom_theme
      ? typeof row.custom_theme === "string"
        ? JSON.parse(row.custom_theme)
        : row.custom_theme
      : undefined,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function ensureTable() {
  await initDb();
}

export async function getAllProfiles(): Promise<Profile[]> {
  await ensureTable();
  const sql = getDb();
  const rows = await sql`SELECT * FROM profiles ORDER BY created_at DESC` as ProfileRow[];
  return rows.map(rowToProfile);
}

export async function getProfileByUsername(username: string): Promise<Profile | undefined> {
  await ensureTable();
  const sql = getDb();
  const rows = await sql`SELECT * FROM profiles WHERE username = ${username} LIMIT 1` as ProfileRow[];
  if (rows.length === 0) return undefined;
  return rowToProfile(rows[0]);
}

export async function saveProfile(profile: Profile): Promise<Profile> {
  await ensureTable();
  const sql = getDb();
  const now = new Date().toISOString();

  const socialLinksJson = JSON.stringify(profile.socialLinks);
  const contentCardsJson = JSON.stringify(profile.contentCards);
  const customThemeJson = profile.customTheme ? JSON.stringify(profile.customTheme) : null;

  // Upsert
  await sql`
    INSERT INTO profiles (id, username, display_name, tagline, bio, avatar_url, email, phone, website, company, job_title, social_links, content_cards, theme_id, custom_theme, created_at, updated_at)
    VALUES (${profile.id}, ${profile.username}, ${profile.displayName}, ${profile.tagline}, ${profile.bio}, ${profile.avatarUrl}, ${profile.email}, ${profile.phone}, ${profile.website}, ${profile.company}, ${profile.jobTitle}, ${socialLinksJson}::jsonb, ${contentCardsJson}::jsonb, ${profile.themeId || "dark"}, ${customThemeJson}::jsonb, ${profile.createdAt || now}, ${now})
    ON CONFLICT (id) DO UPDATE SET
      username = EXCLUDED.username,
      display_name = EXCLUDED.display_name,
      tagline = EXCLUDED.tagline,
      bio = EXCLUDED.bio,
      avatar_url = EXCLUDED.avatar_url,
      email = EXCLUDED.email,
      phone = EXCLUDED.phone,
      website = EXCLUDED.website,
      company = EXCLUDED.company,
      job_title = EXCLUDED.job_title,
      social_links = EXCLUDED.social_links,
      content_cards = EXCLUDED.content_cards,
      theme_id = EXCLUDED.theme_id,
      custom_theme = EXCLUDED.custom_theme,
      updated_at = EXCLUDED.updated_at
  `;

  return { ...profile, updatedAt: now };
}

export async function deleteProfile(id: string): Promise<boolean> {
  await ensureTable();
  const sql = getDb();
  const result = await sql`DELETE FROM profiles WHERE id = ${id}`;
  return result.length >= 0;
}

export async function isUsernameTaken(username: string, excludeId?: string): Promise<boolean> {
  await ensureTable();
  const sql = getDb();
  if (excludeId) {
    const rows = await sql`SELECT id FROM profiles WHERE username = ${username} AND id != ${excludeId} LIMIT 1`;
    return rows.length > 0;
  }
  const rows = await sql`SELECT id FROM profiles WHERE username = ${username} LIMIT 1`;
  return rows.length > 0;
}
