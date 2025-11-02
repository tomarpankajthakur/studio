'use client';

import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getProfileMatches } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { currentUser, users as allUsers } from '@/lib/data';
import type { SuggestedProfile } from '@/lib/types';
import { Sparkles, UserPlus, Loader2 } from 'lucide-react';

const initialState: { output: SuggestedProfile[] | null } = {
  output: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full gap-2">
      {pending ? (
        <>
          <Loader2 className="h-4 w-4 animate-spin" /> Matching...
        </>
      ) : (
        <>
          <Sparkles className="h-4 w-4" /> Find Connections
        </>
      )}
    </Button>
  );
}

function ProfileList({ profiles }: { profiles: SuggestedProfile[] }) {
  return (
    <div className="space-y-4">
      {profiles.map((profile) => (
        <div key={profile.profileId} className="flex items-start gap-4">
          <Avatar>
            <AvatarImage src={profile.avatar} alt={profile.name} />
            <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <p className="font-semibold text-sm">{profile.name}</p>
            <p className="text-xs text-muted-foreground">@{profile.handle}</p>
            <p className="text-sm mt-1 text-muted-foreground">{profile.reason}</p>
          </div>
          <Button variant="outline" size="icon" className="h-8 w-8">
            <UserPlus className="h-4 w-4" />
          </Button>
        </div>
      ))}
    </div>
  );
}


export default function AiProfileMatcher() {
  const [state, formAction, isPending] = useActionState(getProfileMatches, initialState);
  
  // A simplified form action for the demo
  const simplifiedFormAction = async () => {
     const result = await getProfileMatches({userProfile: JSON.stringify(currentUser), userActivity: "posted about web dev"});
     const enrichedResult = result.map(p => {
         const user = allUsers.find(u => u.id === p.profileId) ?? allUsers.find(u => u.name.toLowerCase().includes(p.profileId.toLowerCase().split(' ')[0]));
         return {
             ...p,
             name: user?.name ?? p.profileId,
             handle: user?.handle ?? p.profileId.toLowerCase(),
             avatar: user?.avatar ?? `https://picsum.photos/seed/${p.profileId}/100/100`
         }
     })
     // @ts-ignore
     setState({ output: enrichedResult });
  }

  return (
    <Card className="h-full flex flex-col">
      <CardHeader>
        <CardTitle className="font-headline text-xl">Discover People</CardTitle>
        <CardDescription>AI-powered suggestions for you.</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 flex flex-col justify-between">
        {state.output ? (
          <div className="flex-1 overflow-y-auto pr-2 -mr-4">
            <ProfileList profiles={state.output} />
          </div>
        ) : (
          <div className="text-center text-sm text-muted-foreground flex-1 flex items-center justify-center">
            Click the button to find new people to connect with.
          </div>
        )}
        <form action={simplifiedFormAction} className="mt-6">
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
