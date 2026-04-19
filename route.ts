import { NextRequest, NextResponse } from "next/server";
import { mockVideos } from "@/lib/mockData";

let videos = [...mockVideos];

export async function GET() {
  return NextResponse.json({ ok: true, data: videos });
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const id = `v${Date.now()}`;
  const newVideo = {
    id,
    url: body.url,
    poster: body.poster || undefined,
    user: body.user || { username: "guest" },
    caption: body.caption || "",
    likes: 0,
    music: body.music || "",
    tags: body.tags || [],
    createdAt: new Date().toISOString()
  };
  videos.unshift(newVideo);
  return NextResponse.json({ ok: true, data: newVideo }, { status: 201 });
}
