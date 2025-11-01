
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
import { Home, Users, MessageSquare, Briefcase, Compass, Settings } from 'lucide-react';
import DualIdentitySwitcher from '@/components/oneverse/dual-identity-switcher';
import StoryReel from '@/components/oneverse/story-reel';
import CreatePost from '@/components/oneverse/create-post';
import PostCard from '@/components/oneverse/post-card';
import AiProfileMatcher from '@/components/oneverse/ai-profile-matcher';
import { posts, currentUser } from '@/lib/data';
import Logo from '@/components/oneverse/logo';

const navItems = [
  { href: '/', icon: Home, label: 'Home' },
  { href: '/discover', icon: Compass, label: 'Discover' },
  { href: '/messages', icon: MessageSquare, label: 'Messages' },
  { href: '/communities', icon: Users, label: 'Communities' },
  { href: '/jobs', icon: Briefcase, label: 'Jobs' },
];

export default function OneVerseDashboard() {
  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Left Sidebar */}
      <aside className="fixed top-0 left-0 flex h-full w-20 flex-col items-center border-r bg-card pt-6 pb-4 lg:w-64 lg:items-start lg:p-4">
        <div className="px-4 lg:px-2 mb-8">
            <Logo />
        </div>
        
        <div className="w-full px-2 lg:px-0">
          <DualIdentitySwitcher />
        </div>

        <nav className="mt-8 flex flex-1 flex-col items-center gap-2 lg:items-start lg:w-full">
          {navItems.map((item) => (
            <Link href={item.href} key={item.label} className="w-full">
              <Button variant={item.href === '/' ? 'secondary' : 'ghost'} className="w-full flex justify-center lg:justify-start items-center gap-3">
                <item.icon className="h-5 w-5" />
                <span className="hidden lg:inline">{item.label}</span>
              </Button>
            </Link>
          ))}
        </nav>
        
        <Separator className="my-4 w-10/12 self-center" />

        <div className="mt-auto flex w-full flex-col gap-4 px-2 lg:px-0">
           <Link href="#" className="w-full hidden">
              <Button variant="ghost" className="w-full flex justify-center lg:justify-start items-center gap-3">
                <Settings className="h-5 w-5" />
                <span className="hidden lg:inline">Settings</span>
              </Button>
            </Link>
          <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted cursor-pointer">
            <Avatar className="h-10 w-10">
              <AvatarImage src={currentUser.avatar} alt={currentUser.name} />
              <AvatarFallback>{currentUser.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="hidden lg:flex flex-col">
              <p className="font-semibold text-sm">{currentUser.name}</p>
              <p className="text-xs text-muted-foreground">@{currentUser.handle}</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pl-20 lg:pl-64">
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
