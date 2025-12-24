import PropertyCard from "@/components/property-card";
import { dummyProperties } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";

export default function AllPropertiesPage() {
  return (
    <div className="container mx-auto py-16 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline text-primary">
          All Properties
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">
          Browse through all available listings
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {dummyProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
       <div className="text-center mt-12">
            <Button size="lg">
              Load More
            </Button>
        </div>
    </div>
  );
}
