import { getProfileByUsername } from "@/lib/profiles";
import { notFound } from "next/navigation";
import { getSocialIcon } from "@/lib/social-icons";
import { Metadata } from "next";
import BusinessCardModal from "./BusinessCardModal";
import { headers } from "next/headers";
import { getTheme } from "@/lib/themes";

type Props = {
  params: Promise<{ username: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { username } = await params;
  const profile = await getProfileByUsername(username);
  if (!profile) return { title: "Not Found" };
  return {
    title: `${profile.displayName} のプロフィール`,
    description: profile.bio || profile.tagline,
  };
}

export default async function ProfilePage({ params }: Props) {
  const { username } = await params;
  const profile = await getProfileByUsername(username);
  if (!profile) notFound();

  const hdrs = await headers();
  const host = hdrs.get("host") || "localhost:3000";
  const protocol = host.startsWith("localhost") ? "http" : "https";
  const profileUrl = `${protocol}://${host}/u/${profile.username}`;

  const theme = getTheme(profile.themeId || "dark", profile.customTheme);

  return (
    <div className="min-h-screen" style={{ backgroundColor: theme.bg, color: theme.text }}>
      <div className="max-w-[500px] mx-auto px-5 py-10">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div className="flex-1 pr-4">
            {profile.tagline && (
              <p className="text-sm font-medium mb-1" style={{ color: theme.accent }}>
                {profile.tagline}
              </p>
            )}
            <h1 className="text-2xl font-bold leading-tight" style={{ color: theme.text }}>
              {profile.displayName}
            </h1>
          </div>
          {profile.avatarUrl ? (
            <img
              src={profile.avatarUrl}
              alt="プロフィールアイコン"
              className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
            />
          ) : (
            <div
              className="w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ backgroundColor: theme.surface }}
            >
              <svg className="w-10 h-10" style={{ color: theme.subtext }} fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
              </svg>
            </div>
          )}
        </div>

        {/* Bio */}
        {profile.bio && (
          <p className="text-sm leading-relaxed mb-8 whitespace-pre-wrap" style={{ color: theme.subtext }}>
            {profile.bio}
          </p>
        )}

        {/* Save Contact Button + Modal */}
        <BusinessCardModal
          displayName={profile.displayName}
          tagline={profile.tagline}
          company={profile.company}
          jobTitle={profile.jobTitle}
          email={profile.email}
          phone={profile.phone}
          website={profile.website}
          avatarUrl={profile.avatarUrl}
          username={profile.username}
          profileUrl={profileUrl}
          accent={theme.accent}
          isDark={theme.isDark}
        />

        {/* Social Links */}
        {profile.socialLinks.length > 0 && (
          <div className="grid grid-cols-3 gap-3 mb-8">
            {profile.socialLinks.map((link, i) => {
              const social = getSocialIcon(link.platform);
              return (
                <a
                  key={i}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-2xl p-5 flex flex-col items-center justify-center gap-2 hover:opacity-80 transition-opacity aspect-square"
                  style={{ backgroundColor: theme.cardBg }}
                >
                  <span style={{ color: social.color }}>{social.icon}</span>
                  <span className="text-xs font-medium" style={{ color: theme.cardText }}>
                    {link.label || link.platform}
                  </span>
                </a>
              );
            })}
          </div>
        )}

        {/* Content Cards */}
        {profile.contentCards.map((card) => (
          <a
            key={card.id}
            href={card.linkUrl || "#"}
            target="_blank"
            rel="noopener noreferrer"
            className="block mb-6 rounded-2xl overflow-hidden hover:opacity-90 transition-opacity"
          >
            {card.imageUrl && (
              <div className="relative">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h3 className="text-white font-bold text-lg">{card.title}</h3>
                  {card.description && (
                    <p className="text-gray-300 text-sm mt-1">{card.description}</p>
                  )}
                </div>
              </div>
            )}
            {!card.imageUrl && (
              <div className="p-5 rounded-2xl" style={{ backgroundColor: theme.surface }}>
                <h3 className="font-bold text-lg" style={{ color: theme.text }}>{card.title}</h3>
                {card.description && (
                  <p className="text-sm mt-1" style={{ color: theme.subtext }}>{card.description}</p>
                )}
              </div>
            )}
          </a>
        ))}

        {/* Contact Info */}
        <div className="mt-6 space-y-3">
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.surface }}
            >
              <svg className="w-5 h-5" style={{ color: theme.subtext }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-sm" style={{ color: theme.subtext }}>{profile.email}</span>
            </a>
          )}
          {profile.phone && (
            <a
              href={`tel:${profile.phone}`}
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.surface }}
            >
              <svg className="w-5 h-5" style={{ color: theme.subtext }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span className="text-sm" style={{ color: theme.subtext }}>{profile.phone}</span>
            </a>
          )}
          {profile.website && (
            <a
              href={profile.website}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition-opacity hover:opacity-80"
              style={{ backgroundColor: theme.surface }}
            >
              <svg className="w-5 h-5" style={{ color: theme.subtext }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
              </svg>
              <span className="text-sm truncate" style={{ color: theme.subtext }}>{profile.website}</span>
            </a>
          )}
        </div>

        {/* Footer */}
        <div className="mt-12 flex justify-center">
          <a href="/" className="flex items-center gap-2 text-sm opacity-40 hover:opacity-60" style={{ color: theme.subtext }}>
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <rect x="2" y="4" width="20" height="16" rx="2" />
              <path d="M7 10h10M7 14h6" stroke={theme.isDark ? "white" : theme.bg} strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            My Prairie Card
          </a>
        </div>
      </div>
    </div>
  );
}
