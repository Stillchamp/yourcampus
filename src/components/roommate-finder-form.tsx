'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { findRoommates } from '@/app/roommate-finder/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Loader2, Sparkles } from 'lucide-react';
import RoommateCard from './roommate-card';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';

const initialState = {
  message: '',
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" className="w-full h-12 text-lg" disabled={pending}>
      {pending ? (
        <>
          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
          Finding Matches...
        </>
      ) : (
        <>
         <Sparkles className="mr-2 h-5 w-5" />
          Find My Match
        </>
      )}
    </Button>
  );
}

export function RoommateFinderForm() {
  const [state, formAction] = useActionState(findRoommates, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message && !state.errors) {
        toast({
            title: state.matches && state.matches.length > 0 ? "Matches Found!" : "No Matches Found",
            description: state.message,
            variant: state.matches && state.matches.length > 0 ? "default" : "destructive",
        })
    }
    if (state.errors) {
        toast({
            title: "Validation Error",
            description: state.message,
            variant: "destructive",
        })
    }
  }, [state, toast]);

  return (
    <div>
      <Card className="shadow-lg">
        <CardHeader>
          <CardTitle>Your Roommate Profile</CardTitle>
          <CardDescription>This information will be used by our AI to find the best possible matches for you.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={formAction} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="location">Preferred Location</Label>
                    <Input id="location" name="location" placeholder="e.g., Near Main Gate" required />
                    {state.errors?.location && <p className="text-sm font-medium text-destructive">{state.errors.location[0]}</p>}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="budget">Your Budget (per year)</Label>
                    <Input id="budget" name="budget" placeholder="e.g., 100,000 - 150,000" required />
                    {state.errors?.budget && <p className="text-sm font-medium text-destructive">{state.errors.budget[0]}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="gender">Your Gender</Label>
                    <Select name="gender" required>
                        <SelectTrigger id="gender">
                            <SelectValue placeholder="Select your gender" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="male">Male</SelectItem>
                            <SelectItem value="female">Female</SelectItem>
                            <SelectItem value="other">Prefer not to say</SelectItem>
                        </SelectContent>
                    </Select>
                    {state.errors?.gender && <p className="text-sm font-medium text-destructive">{state.errors.gender[0]}</p>}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="lifestyle">Your Lifestyle</Label>
                     <Select name="lifestyle" required>
                        <SelectTrigger id="lifestyle">
                            <SelectValue placeholder="Select your lifestyle" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="quiet and studious">Quiet & Studious</SelectItem>
                            <SelectItem value="social and outgoing">Social & Outgoing</SelectItem>
                            <SelectItem value="a healthy balance of both">A bit of both</SelectItem>
                        </SelectContent>
                    </Select>
                    {state.errors?.lifestyle && <p className="text-sm font-medium text-destructive">{state.errors.lifestyle[0]}</p>}
                </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="preferences">Other Preferences & About You</Label>
              <Textarea
                id="preferences"
                name="preferences"
                placeholder="Tell us more about what you're looking for in a roommate and a bit about yourself (e.g., must be clean, no pets, I enjoy video games, etc.)"
                required
              />
              {state.errors?.preferences && <p className="text-sm font-medium text-destructive">{state.errors.preferences[0]}</p>}
            </div>

            <SubmitButton />
          </form>
        </CardContent>
      </Card>
      
      {state.matches && state.matches.length > 0 && (
        <div className="mt-16">
            <h2 className="text-3xl font-bold font-headline text-center mb-2">Your Top Matches</h2>
            <p className="text-muted-foreground text-center mb-8">Our AI has found these students to be highly compatible with you.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {state.matches.map((match, index) => (
                    <RoommateCard key={index} roommate={match} />
                ))}
            </div>
        </div>
      )}
    </div>
  );
}
