import { NextRequest, NextResponse } from "next/server";
import {
  getProfileByUsername,
  saveProfile,
  deleteProfile,
  isUsernameTaken,
} from "@/lib/profiles";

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
  return NextResponse.json(profile);
}

export async function PUT(
  request: NextRequest,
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

  const body = await request.json();

  if (body.username && body.username !== profile.username) {
    if (await isUsernameTaken(body.username, profile.id)) {
      return NextResponse.json(
        { error: "このusernameは既に使用されています" },
        { status: 409 }
      );
    }
  }

  const updated = {
    ...profile,
    ...body,
    id: profile.id,
    createdAt: profile.createdAt,
  };

  await saveProfile(updated);
  return NextResponse.json(updated);
}

export async function DELETE(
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

  await deleteProfile(profile.id);
  return NextResponse.json({ message: "削除しました" });
}
