import { ListPropertyForm } from "@/components/list-property-form";
import { Home } from "lucide-react";

export default function ListPropertyPage() {
  return (
    <div className="bg-secondary/20">
      <div className="container mx-auto py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
                <Home className="h-10 w-10 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary tracking-tight">
                  List Your Property
              </h1>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                  Fill out the form below to list your property on Campus Cribs and reach thousands of students.
              </p>
          </div>
          <ListPropertyForm />
        </div>
      </div>
    </div>
  );
}
