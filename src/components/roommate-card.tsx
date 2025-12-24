import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import type { RoommateProfile } from '@/lib/types';
import { MessageSquare, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Textarea } from './ui/textarea';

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
        <Dialog>
          <DialogTrigger asChild>
            <Button className="w-full bg-accent hover:bg-accent/90">
              <MessageSquare className="mr-2 h-4 w-4" />
              Connect
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Chat with {roommate.name}</DialogTitle>
              <DialogDescription>
                Break the ice and see if you'd be great roommates!
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="p-4 bg-muted/50 rounded-lg min-h-[200px] flex flex-col justify-end">
                <p className="text-sm p-2 rounded-lg bg-primary text-primary-foreground self-start max-w-[80%]">
                  Hey {roommate.name}, I saw your profile on yCampus. Looks like we might be a good match as roommates!
                </p>
              </div>
              <div className="relative">
                <Textarea placeholder="Type your message..." className="pr-12" />
                <Button size="icon" variant="ghost" className="absolute top-1/2 right-2 -translate-y-1/2">
                  <Send className="h-5 w-5 text-muted-foreground" />
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
