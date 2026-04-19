export type Video = {
  id: string;
  url: string;
  poster?: string;
  user: {
    username: string;
    avatar?: string;
  };
  caption: string;
  likes: number;
  music?: string;
  tags?: string[];
  createdAt: string;
};
