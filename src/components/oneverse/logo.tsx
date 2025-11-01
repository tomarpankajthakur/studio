import Link from 'next/link';
import { Layers3 } from 'lucide-react';

const Logo = () => {
  return (
    <Link href="/" className="flex items-center gap-2">
      <div className="bg-primary text-primary-foreground p-2 rounded-lg">
        <Layers3 className="h-6 w-6" />
      </div>
      <span className="hidden lg:inline text-xl font-headline font-bold">
        OneVerse
      </span>
    </Link>
  );
};

export default Logo;
