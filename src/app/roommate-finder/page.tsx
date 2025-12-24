import { RoommateFinderForm } from "@/components/roommate-finder-form";
import { Users } from "lucide-react";

export default function RoommateFinderPage() {
  return (
    <div className="bg-secondary/20">
      <div className="container mx-auto py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <Users className="h-10 w-10 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
                  Find Your Perfect Roommate
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                  Answer a few questions about your lifestyle and preferences, and let our AI find the most compatible roommates for you.
              </p>
          </div>
          <RoommateFinderForm />
        </div>
      </div>
    </div>
  );
}
