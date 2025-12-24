import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { RoommateProfile } from '@/lib/types';
import { MessageSquare } from 'lucide-react';

type RoommateCardProps = {
  roommate: RoommateProfile;
};

export default function RoommateCard({ roommate }: RoommateCardProps) {
  return (
    <Card className="flex flex-col text-center hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="items-center">
        <Avatar className="w-24 h-24 mb-4 border-4 border-background ring-2 ring-primary">
          <AvatarImage src={`https://picsum.photos/seed/${roommate.name.split(' ').join('')}/200/200`} alt={roommate.name} data-ai-hint="person portrait" />
          <AvatarFallback>{roommate.name.charAt(0)}</AvatarFallback>
        </Avatar>
        <CardTitle className="font-headline">{roommate.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div>
          <p className="text-sm font-medium text-muted-foreground mb-1">Compatibility Score</p>
          <div className="relative h-2 w-full">
            <Progress value={roommate.compatibilityScore} className="w-full h-2" />
          </div>
          <p className="text-lg font-bold text-primary mt-1">{roommate.compatibilityScore}%</p>
        </div>
        <CardDescription className="italic">"{roommate.profile}"</CardDescription>
      </CardContent>
      <CardFooter>
        <Button className="w-full bg-accent hover:bg-accent/90">
          <MessageSquare className="mr-2 h-4 w-4" />
          Connect
        </Button>
      </CardFooter>
    </Card>
  );
}
