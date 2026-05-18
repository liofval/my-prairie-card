import { NextRequest, NextResponse } from "next/server";
import { getProfileByUsername } from "@/lib/profiles";

function escapeVCard(str: string): string {
  return str.replace(/[\\;,]/g, "\\$&").replace(/\n/g, "\\n");
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ username: string }> }
) {
  const { username } = await params;
  const profile = await getProfileByUsername(username);
  if (!profile) {
    return NextResponse.json(
      { error: "プロフィールが見つかりません" },
      { status: 404 }
    );
  }

  const lines: string[] = [
    "BEGIN:VCARD",
    "VERSION:3.0",
    `FN:${escapeVCard(profile.displayName)}`,
  ];

  if (profile.company || profile.jobTitle) {
    lines.push(`ORG:${escapeVCard(profile.company)}`);
    lines.push(`TITLE:${escapeVCard(profile.jobTitle || profile.tagline)}`);
  } else if (profile.tagline) {
    lines.push(`TITLE:${escapeVCard(profile.tagline)}`);
  }

  if (profile.email) {
    lines.push(`EMAIL;TYPE=INTERNET:${profile.email}`);
  }

  if (profile.phone) {
    lines.push(`TEL;TYPE=CELL:${profile.phone}`);
  }

  if (profile.website) {
    lines.push(`URL:${profile.website}`);
  }

  if (profile.bio) {
    lines.push(`NOTE:${escapeVCard(profile.bio)}`);
  }

  for (const link of profile.socialLinks) {
    lines.push(`X-SOCIALPROFILE;TYPE=${link.platform}:${link.url}`);
  }

  lines.push("END:VCARD");

  const vcardContent = lines.join("\r\n");

  return new NextResponse(vcardContent, {
    status: 200,
    headers: {
      "Content-Type": "text/vcard; charset=utf-8",
      "Content-Disposition": `attachment; filename="${encodeURIComponent(profile.displayName)}.vcf"`,
    },
  });
}
