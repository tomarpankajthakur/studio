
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
import { Separator } from '@/components/ui/separator';
import { Home, Users, MessageSquare, Briefcase, Compass, Settings, PanelLeft } from 'lucide-react';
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
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/communities', icon: Users, label: 'Communities' },
  { href: '/jobs', icon: Briefcase, label: 'Jobs' },
];

export default function OneVerseDashboard() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Left Sidebar */}
      <aside 
        className={cn(
          "fixed top-0 left-0 flex h-full flex-col border-r bg-card transition-all duration-300 ease-in-out z-20",
          isSidebarOpen ? 'w-64 p-4' : 'w-20 items-center py-4'
        )}
      >
        <div className={cn("mb-8", isSidebarOpen ? "px-2" : "px-4")}>
          <Logo isSidebarOpen={isSidebarOpen} />
        </div>
        
        <div className={cn("w-full", isSidebarOpen ? "" : "px-2")}>
          <DualIdentitySwitcher isSidebarOpen={isSidebarOpen} />
        </div>

        <nav className="mt-8 flex flex-1 flex-col items-center gap-2 w-full">
          {navItems.map((item) => (
            <Link href={item.href} key={item.label} className="w-full">
              <Button 
                variant={item.href === '/' ? 'secondary' : 'ghost'} 
                className={cn(
                  "w-full flex items-center gap-3",
                  isSidebarOpen ? 'justify-start' : 'justify-center'
                )}
              >
                <item.icon className="h-5 w-5" />
                {isSidebarOpen && <span className="">{item.label}</span>}
              </Button>
            </Link>
          ))}
        </nav>
        
        <Separator className="my-4 w-10/12 self-center" />

        <div className={cn("mt-auto flex w-full flex-col gap-4", isSidebarOpen ? "" : "px-2")}>
           <Link href="#" className="w-full hidden">
              <Button 
                variant="ghost" 
                className={cn(
                  "w-full flex items-center gap-3",
                  isSidebarOpen ? 'justify-start' : 'justify-center'
                )}
              >
                <Settings className="h-5 w-5" />
                {isSidebarOpen && <span>Settings</span>}
              </Button>
            </Link>
          <div className={cn(
            "flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer",
            !isSidebarOpen && 'justify-center'
          )}>
            <Avatar className="h-10 w-10">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            {isSidebarOpen && (
              <div className="flex flex-col">
                <p className="font-semibold text-sm">{currentUser.name}</p>
                <p className="text-xs text-muted-foreground">@{currentUser.handle}</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main 
        className={cn(
          "flex-1 overflow-y-auto transition-all duration-300 ease-in-out",
          isSidebarOpen ? 'pl-64' : 'pl-20'
        )}
      >
        <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 backdrop-blur-sm px-4 lg:h-[60px]">
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={toggleSidebar}>
            <PanelLeft className="h-4 w-4" />
          </Button>
          <h1 className="text-lg font-semibold">Home</h1>
        </header>

        <div className="mx-auto max-w-3xl py-6 px-4 sm:px-6 lg:px-8">
          <StoryReel />
          <CreatePost user={currentUser} />
          <div className="mt-6 space-y-6">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </main>

      {/* Right Sidebar */}
      <aside className="hidden xl:block w-80 fixed right-0 top-0 h-full border-l bg-card p-6">
        <AiProfileMatcher />
      </aside>
    </div>
  );
}
