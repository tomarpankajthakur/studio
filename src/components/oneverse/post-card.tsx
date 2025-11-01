'use client';

import Image from 'next/image';
import type { Post } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { useIdentity } from '@/hooks/use-identity';

type PostCardProps = {
  post: Post;
};

export default function PostCard({ post }: PostCardProps) {
  const { mode } = useIdentity();
  const { author, content, image, imageHint, timestamp, likes, comments } = post;

  // Simple logic to filter posts based on identity mode
  if (mode !== 'social' && post.type === 'social') {
    return null;
  }
  if (mode !== 'professional' && post.type === 'professional') {
    return null;
  }

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex flex-row items-center gap-3 p-4">
        <Avatar>
          <AvatarImage src={author.avatar} alt={author.name} />
          <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <p className="font-semibold">{author.name}</p>
          <p className="text-sm text-muted-foreground">@{author.handle} &middot; {timestamp}</p>
        </div>
        <Button variant="ghost" size="icon">
          <MoreHorizontal className="h-5 w-5" />
        </Button>
      </CardHeader>
      <CardContent className="px-4 pb-0">
        <p className="whitespace-pre-wrap">{content}</p>
      </CardContent>
      {image && (
        <div className="mt-4 relative aspect-[3/2] w-full">
          <Image
            src={image}
            alt="Post image"
            fill
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
      )}
      <CardFooter className="p-4 flex flex-col items-start">
        <div className="flex w-full justify-between text-muted-foreground text-sm mb-2">
            <span>{likes} Likes</span>
            <span>{comments.length} Comments</span>
        </div>
        <div className="grid grid-cols-4 w-full border-t pt-2">
          <Button variant="ghost" className="flex items-center gap-2">
            <Heart className="h-5 w-5" /> Like
          </Button>
          <Button variant="ghost" className="flex items-center gap-2">
            <MessageCircle className="h-5 w-5" /> Comment
          </Button>
          <Button variant="ghost" className="flex items-center gap-2">
            <Send className="h-5 w-5" /> Share
          </Button>
          <Button variant="ghost" className="flex items-center gap-2">
            <Bookmark className="h-5 w-5" /> Save
          </Button>
        </div>
      </CardFooter>
    </Card>
  );
}
