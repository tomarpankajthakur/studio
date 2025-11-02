'use client';

import { useState, useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { getAICaption } from '@/app/actions';
import type { User } from '@/lib/types';
import { AICaptionGeneratorOutput } from '@/ai/flows/ai-caption-generator';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Bot, Clipboard, ClipboardCheck, CornerDownLeft, Sparkles, Image as ImageIcon, Video, Mic, Clapperboard, Smile, Phone } from 'lucide-react';
import { Avatar, AvatarImage, AvatarFallback } from '../ui/avatar';
import { Separator } from '../ui/separator';

type AiCaptionGeneratorProps = {
  user: User;
  onPostCreated: () => void;
};

const initialState: { output: AICaptionGeneratorOutput | null } = {
  output: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="gap-2">
      {pending ? (
        <>
          <Bot className="h-4 w-4 animate-spin" /> Generating...
        </>
      ) : (
        <>
          <Sparkles className="h-4 w-4" /> Generate Suggestions
        </>
      )}
    </Button>
  );
}

function CopyButton({ textToCopy }: { textToCopy: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Button variant="ghost" size="icon" onClick={handleCopy} className="h-7 w-7">
      {copied ? <ClipboardCheck className="h-4 w-4 text-green-500" /> : <Clipboard className="h-4 w-4" />}
    </Button>
  );
}

export default function AiCaptionGenerator({ user, onPostCreated }: AiCaptionGeneratorProps) {
  const [state, formAction] = useActionState(getAICaption, initialState);
  const [postContent, setPostContent] = useState('');

  const handleCaptionClick = (caption: string) => {
    setPostContent(prev => prev ? `${prev}\n\n${caption}` : caption);
  }

  const handleHashtagClick = (hashtag: string) => {
    setPostContent(prev => `${prev} ${hashtag}`);
  }

  return (
    <div className="grid gap-4">
      <div className="flex items-start gap-4">
        <Avatar>
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <Textarea
          placeholder={`What's on your mind, ${user.name.split(' ')[0]}?`}
          className="min-h-[120px] text-base"
          value={postContent}
          onChange={(e) => setPostContent(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap items-center gap-2 -mt-2 ml-16">
        <Button variant="outline" size="icon" className="h-8 w-8"><ImageIcon className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" className="h-8 w-8"><Video className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" className="h-8 w-8"><Clapperboard className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" className="h-8 w-8"><Mic className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" className="h-8 w-8"><Phone className="h-4 w-4" /></Button>
        <Button variant="outline" size="icon" className="h-8 w-8"><Smile className="h-4 w-4" /></Button>
      </div>

      <Separator />

      <form action={formAction} className="space-y-4">
        <Textarea
          name="contentDescription"
          placeholder="Describe your content for AI suggestions (e.g., 'A photo of a sunset')..."
          required
        />
        <div className="flex justify-end">
          <SubmitButton />
        </div>
      </form>

      {state.output && (
        <Card>
          <CardContent className="p-4 space-y-4">
            <div>
              <h3 className="text-sm font-semibold mb-2">Suggested Captions:</h3>
              <div className="space-y-2">
                {state.output.captions.map((caption, index) => (
                  <div key={index} className="flex items-center justify-between p-2 rounded-md bg-muted/50 text-sm">
                    <p>{caption}</p>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="icon" onClick={() => handleCaptionClick(caption)} className="h-7 w-7"><CornerDownLeft className="h-4 w-4" /></Button>
                      <CopyButton textToCopy={caption} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold mb-2">Suggested Hashtags:</h3>
              <div className="flex flex-wrap gap-2">
                {state.output.hashtags.map((tag, index) => (
                  <Badge key={index} variant="secondary" className="cursor-pointer" onClick={() => handleHashtagClick(tag)}>
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-end">
        <Button onClick={onPostCreated} disabled={!postContent}>Post</Button>
      </div>
    </div>
  );
}
