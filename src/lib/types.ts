export type User = {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  bio?: string;
  skills?: string[];
  interests?: string[];
};

export type Comment = {
  id: string;
  user: User;
  content: string;
  timestamp: string;
};

export type Post = {
  id: string;
  author: User;
  content: string;
  image?: string;
  imageHint?: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  type: 'social' | 'professional';
};

export type Story = {
  id: string;
  user: User;
  imageUrl: string;
  imageHint: string;
  timestamp: string;
};

export type SuggestedProfile = {
  profileId: string;
  name: string;
  handle: string;
  avatar: string;
  reason: string;
};
