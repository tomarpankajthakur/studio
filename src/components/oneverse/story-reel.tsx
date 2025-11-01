import { stories } from '@/lib/data';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area';

export default function StoryReel() {
  return (
    <div className="w-full">
      <ScrollArea className="w-full whitespace-nowrap rounded-md">
        <div className="flex w-max space-x-4 pb-4">
          {stories.map((story) => (
            <div key={story.id} className="flex flex-col items-center gap-2 cursor-pointer group">
              <Avatar className="h-16 w-16 border-2 border-transparent ring-2 ring-accent group-hover:ring-primary transition-all duration-300">
                <AvatarImage src={story.user.avatar} alt={story.user.name} />
                <AvatarFallback>{story.user.name.charAt(0).toUpperCase()}</AvatarFallback>
              </Avatar>
              <p className="text-xs font-medium text-center truncate w-16">{story.user.name}</p>
            </div>
          ))}
        </div>
        <ScrollBar orientation="horizontal" />
      </ScrollArea>
    </div>
  );
}
