"use client";

import { useEffect, useRef, useState } from "react";
import type { Video } from "@/lib/types";

type Props = { video: Video };

export default function VideoCard({ video }: Props) {
  const ref = useRef<HTMLVideoElement | null>(null);
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(video.likes);

  useEffect(() => {
    // Auto play/pause based on viewport visibility
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) el.play().catch(() => {});
          else el.pause();
        });
      },
      { threshold: 0.6 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const key = `liked:${video.id}`;
    const was = localStorage.getItem(key);
    if (was) setLiked(true);
  }, [video.id]);

  function toggleLike() {
    const key = `liked:${video.id}`;
    setLiked(v => {
      const next = !v;
      if (next) {
        localStorage.setItem(key, "1");
        setLikes(l => l + 1);
      } else {
        localStorage.removeItem(key);
        setLikes(l => Math.max(0, l - 1));
      }
      return next;
    });
  }

  return (
    <div className="h-[92vh] w-full snap-start relative">
      <video
        ref={ref}
        src={video.url}
        poster={video.poster}
        controls={false}
        className="h-full w-full object-cover"
        playsInline
        loop
        muted
      />
      <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 via-transparent to-black/30" />
      <div className="absolute left-4 bottom-24 right-20 space-y-2 pointer-events-none">
        <div className="text-xs opacity-80">@{video.user.username}</div>
        <div className="text-base font-medium">{video.caption}</div>
        {video.music && <div className="text-xs opacity-70">♪ {video.music}</div>}
      </div>
      <div className="absolute right-4 bottom-28 flex flex-col items-center gap-4">
        <button onClick={toggleLike} className="pointer-events-auto rounded-full bg-white/10 px-4 py-2 text-sm border border-white/20">
          {liked ? "♥" : "♡"} {likes}
        </button>
        <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(video.url)}`} target="_blank" className="pointer-events-auto rounded-full bg-white/10 px-4 py-2 text-sm border border-white/20">
          Share
        </a>
      </div>
    </div>
  );
}
