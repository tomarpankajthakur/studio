
'use client';

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useIdentity } from '@/hooks/use-identity';
import { Briefcase, Users } from 'lucide-react';
import { cn } from '@/lib/utils';

type DualIdentitySwitcherProps = {
    isSidebarOpen?: boolean;
};

export default function DualIdentitySwitcher({ isSidebarOpen = true }: DualIdentitySwitcherProps) {
  const { mode, toggleMode } = useIdentity();
  const isProfessional = mode === 'professional';

  return (
    <div className={cn(
        "flex flex-col gap-3 w-full",
        isSidebarOpen ? 'items-start' : 'items-center'
    )}>
      {isSidebarOpen && (
        <div className="flex items-center space-x-2">
            <Label htmlFor="identity-switch" className="text-sm font-medium">
            {isProfessional ? 'Professional' : 'Social'} Mode
            </Label>
        </div>
      )}
      <div className={cn(
        "flex items-center gap-2 w-full",
        isSidebarOpen ? 'justify-start' : 'justify-center'
        )}>
        <Users className={`h-5 w-5 transition-colors ${!isProfessional ? 'text-primary' : 'text-muted-foreground'}`} />
        <Switch
          id="identity-switch"
          checked={isProfessional}
          onCheckedChange={toggleMode}
          aria-label="Toggle between Social and Professional modes"
        />
        <Briefcase className={`h-5 w-5 transition-colors ${isProfessional ? 'text-primary' : 'text-muted-foreground'}`} />
      </div>
    </div>
  );
}
