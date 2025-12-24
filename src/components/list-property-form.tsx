"use client";

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { listProperty } from '@/app/list-property/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles } from 'lucide-react';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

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
          Submitting...
        </>
      ) : (
        <>
         <Sparkles className="mr-2 h-5 w-5" />
          List My Property
        </>
      )}
    </Button>
  );
}

export function ListPropertyForm() {
  const [state, formAction] = useActionState(listProperty, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (!state.message) return;
    if (state.errors) {
        toast({
            title: "Validation Error",
            description: state.message,
            variant: "destructive",
        })
    } else {
        toast({
            title: "Success!",
            description: state.message,
        })
    }
  }, [state, toast]);

  if (state.message && !state.errors) {
    return (
        <Alert>
            <AlertTitle>Property Listed!</AlertTitle>
            <AlertDescription>
                {state.message} You can view your new listing on the properties page.
                <div className="mt-4">
                    <Button asChild>
                        <a href="/properties">Go to Properties</a>
                    </Button>
                </div>
            </AlertDescription>
        </Alert>
    )
  }

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle>Property Details</CardTitle>
        <CardDescription>Please provide as much detail as possible to attract the right tenants.</CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-6">
            <div className="space-y-2">
                <Label htmlFor="title">Property Title</Label>
                <Input id="title" name="title" placeholder="e.g., Cozy Self-Contained Near Main Gate" required />
                {state.errors?.title && <p className="text-sm font-medium text-destructive">{state.errors.title[0]}</p>}
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" placeholder="Describe the property, its features, and the neighborhood." required />
                {state.errors?.description && <p className="text-sm font-medium text-destructive">{state.errors.description[0]}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" placeholder="e.g., Harmony Estate" required />
                    {state.errors?.location && <p className="text-sm font-medium text-destructive">{state.errors.location[0]}</p>}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="price">Price (per year)</Label>
                    <Input id="price" name="price" type="number" placeholder="e.g., 150000" required />
                    {state.errors?.price && <p className="text-sm font-medium text-destructive">{state.errors.price[0]}</p>}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                    <Label htmlFor="type">Property Type</Label>
                    <Select name="type" required>
                        <SelectTrigger id="type">
                            <SelectValue placeholder="Select property type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="self-contain">Self-Contained</SelectItem>
                            <SelectItem value="single room">Single Room</SelectItem>
                            <SelectItem value="shared">Shared Room</SelectItem>
                        </SelectContent>
                    </Select>
                    {state.errors?.type && <p className="text-sm font-medium text-destructive">{state.errors.type[0]}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="rooms">Number of Rooms</Label>
                    <Input id="rooms" name="rooms" type="number" placeholder="e.g., 1" required />
                    {state.errors?.rooms && <p className="text-sm font-medium text-destructive">{state.errors.rooms[0]}</p>}
                </div>
            </div>
          
          <SubmitButton />
        </form>
      </CardContent>
    </Card>
  );
}
