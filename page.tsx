import { mockVideos } from "@/lib/mockData";
import Link from "next/link";

export default function ProfilePage({ params }: { params: { username: string } }) {
  const username = params.username;
  const vids = mockVideos.filter(v => v.user.username === username);
  return (
    <div className="max-w-md mx-auto p-4 space-y-6">
      <div className="flex items-center gap-3">
        <div className="size-12 rounded-full bg-white/10" />
        <div>
          <div className="text-lg font-semibold">@{username}</div>
          <div className="text-sm opacity-70">{vids.length} videos</div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {vids.map(v => (
          <Link key={v.id} href={"/"} className="block aspect-[9/16] bg-white/10 rounded-lg" />
        ))}
      </div>
    </div>
  );
}
