'use client';

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { useIdentity } from '@/hooks/use-identity';
import { Briefcase, Users } from 'lucide-react';

export default function DualIdentitySwitcher() {
  const { mode, toggleMode } = useIdentity();
  const isProfessional = mode === 'professional';

  return (
    <div className="flex flex-col items-center lg:items-start gap-3 w-full">
      <div className="hidden lg:flex items-center space-x-2">
        <Label htmlFor="identity-switch" className="text-sm font-medium">
          {isProfessional ? 'Professional' : 'Social'} Mode
        </Label>
      </div>
      <div className="flex items-center justify-center lg:justify-start gap-2 w-full">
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
