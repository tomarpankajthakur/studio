
'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Separator } from '@/components/ui/separator';
import { Home, Users, MessageSquare, Briefcase, Compass, Settings, PanelLeft, MoreHorizontal, Clapperboard, Phone, UserPlus, Camera } from 'lucide-react';
import DualIdentitySwitcher from '@/components/oneverse/dual-identity-switcher';
import StoryReel from '@/components/oneverse/story-reel';
import CreatePost from '@/components/oneverse/create-post';
import PostCard from '@/components/oneverse/post-card';
import AiProfileMatcher from '@/components/oneverse/ai-profile-matcher';
import { posts, currentUser } from '@/lib/data';
import Logo from '@/components/oneverse/logo';
import { cn } from '@/lib/utils';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/camera', icon: Camera, label: 'Camera' },
  { href: '/shorts', icon: Clapperboard, label: 'Shorts' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
];

const moreNavItems = [
    { href: '/communities', icon: Users, label: 'Groups' },
    { href: '/calls', icon: Phone, label: 'Calls' },
    { href: '/jobs', icon: Briefcase, label: 'Jobs' },
    { href: '/people', icon: UserPlus, label: 'People' },
];

export default function OneVerseDashboard() {

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 backdrop-blur-sm px-4">
        <div className="flex items-center gap-4">
            <Logo isSidebarOpen={true} />
        </div>
        <nav className="hidden md:flex items-center gap-2">
            {navItems.map((item) => (
            <Link href={item.href} key={item.label}>
              <Button 
                variant={item.href === '/' ? 'secondary' : 'ghost'} 
                size="icon"
                aria-label={item.label}
              >
                <item.icon className="h-5 w-5" />
              </Button>
            </Link>
          ))}
            <DropdownMenu>
                <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon" aria-label="More options">
                        <MoreHorizontal className="h-5 w-5" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                    {moreNavItems.map(item => (
                         <DropdownMenuItem key={item.label} asChild>
                            <Link href={item.href} className="flex items-center gap-2">
                                <item.icon className="h-4 w-4" />
                                <span>{item.label}</span>
                            </Link>
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </nav>
        <div className="flex items-center gap-4">
            <DualIdentitySwitcher isSidebarOpen={false} />
            <Avatar className="h-9 w-9">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pt-16">
        <div className="flex justify-center">
            <div className="w-full max-w-3xl py-6 px-4 sm:px-6 lg:px-8">
              <StoryReel />
              <CreatePost user={currentUser} />
              <div className="mt-6 space-y-6">
                {posts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            </div>
    
            {/* Right Sidebar */}
            <aside className="hidden xl:block w-80 sticky top-16 h-[calc(100vh-4rem)] border-l bg-card p-6">
              <AiProfileMatcher />
            </aside>
        </div>
      </main>

    </div>
  );
}
