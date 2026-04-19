import { Video } from "./types";

export const mockVideos: Video[] = [
  {
    id: "v1",
    url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    poster: "https://images.unsplash.com/photo-1526312426976-593c2b48b1b1",
    user: { username: "alice" },
    caption: "Bunga mekar 🌸 #relax #nature",
    likes: 321,
    music: "lofi beat",
    tags: ["nature","relax"],
    createdAt: new Date().toISOString()
  },
  {
    id: "v2",
    url: "https://sample-videos.com/video321/mp4/720/big_buck_bunny_720p_1mb.mp4",
    poster: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
    user: { username: "bob" },
    caption: "Latihan coding #devlife",
    likes: 120,
    music: "chillhop",
    tags: ["coding","tutorial"],
    createdAt: new Date().toISOString()
  },
  {
    id: "v3",
    url: "https://media.w3.org/2010/05/sintel/trailer_hd.mp4",
    poster: "https://images.unsplash.com/photo-1520974722074-3bdb270a3c1e",
    user: { username: "ika" },
    caption: "Workflow builder sneak peek 👀 #kodaflow",
    likes: 999,
    music: "synthwave",
    tags: ["kodaflow","update"],
    createdAt: new Date().toISOString()
  }
];
