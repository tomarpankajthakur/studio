'use client';

import type { User } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import AiCaptionGenerator from './ai-caption-generator';
import { useState } from 'react';

type CreatePostProps = {
  user: User;
};

export default function CreatePost({ user }: CreatePostProps) {
  const [open, setOpen] = useState(false);

  return (
    <Card className="mt-6">
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <Avatar>
            <AvatarImage src={user.avatar} alt={user.name} />
            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                className="w-full justify-start rounded-full bg-muted hover:bg-secondary text-muted-foreground"
              >
                What's on your mind, {user.name.split(' ')[0]}?
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[525px]">
              <DialogHeader>
                <DialogTitle className="text-center font-headline text-2xl">Create Post</DialogTitle>
              </DialogHeader>
              <AiCaptionGenerator user={user} onPostCreated={() => setOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </CardContent>
    </Card>
  );
}
