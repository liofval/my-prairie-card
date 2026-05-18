import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { getAllProfiles, saveProfile, isUsernameTaken } from "@/lib/profiles";
import { Profile } from "@/lib/types";

export async function GET() {
  const profiles = await getAllProfiles();
  return NextResponse.json(profiles);
}

export async function POST(request: NextRequest) {
  const body = await request.json();

  if (!body.username || !body.displayName) {
    return NextResponse.json(
      { error: "username と displayName は必須です" },
      { status: 400 }
    );
  }

  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(body.username)) {
    return NextResponse.json(
      { error: "username は英数字、ハイフン、アンダースコアのみ使用できます" },
      { status: 400 }
    );
  }

  if (await isUsernameTaken(body.username)) {
    return NextResponse.json(
      { error: "このusernameは既に使用されています" },
      { status: 409 }
    );
  }

  const now = new Date().toISOString();
  const profile: Profile = {
    id: uuidv4(),
    username: body.username,
    displayName: body.displayName,
    tagline: body.tagline || "",
    bio: body.bio || "",
    avatarUrl: body.avatarUrl || "",
    email: body.email || "",
    phone: body.phone || "",
    website: body.website || "",
    company: body.company || "",
    jobTitle: body.jobTitle || "",
    socialLinks: body.socialLinks || [],
    contentCards: body.contentCards || [],
    themeId: body.themeId || "dark",
    customTheme: body.customTheme || undefined,
    createdAt: now,
    updatedAt: now,
  };

  await saveProfile(profile);
  return NextResponse.json(profile, { status: 201 });
}
