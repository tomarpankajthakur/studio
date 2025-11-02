
import Link from 'next/link';
import { Layers3 } from 'lucide-react';
import { cn } from '@/lib/utils';

type LogoProps = {
  isSidebarOpen?: boolean;
};

const Logo = ({ isSidebarOpen = true }: LogoProps) => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Layers3 className="h-6 w-6" />
      </div>
      <span className={cn(
        "text-xl font-headline font-bold",
        isSidebarOpen ? "lg:inline" : "hidden"
      )}>
        OneVerse
      </span>
    </Link>
  );
};

export default Logo;
