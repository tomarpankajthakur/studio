import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function JobsPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background">
      <h1 className="text-4xl font-bold font-headline mb-4">Jobs & Internships</h1>
      <p className="text-muted-foreground mb-8">This section is under construction.</p>
      <Link href="/">
        <Button>Go Back to Home</Button>
      </Link>
    </div>
  );
}
