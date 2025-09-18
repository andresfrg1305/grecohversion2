import Link from 'next/link';
import { Building2 } from 'lucide-react';
import { cn } from '@/lib/utils';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={cn("flex items-center gap-2 font-semibold font-headline", className)}>
      <Building2 className="h-6 w-6 text-accent" />
      <span className="">ResControl</span>
    </Link>
  );
}
