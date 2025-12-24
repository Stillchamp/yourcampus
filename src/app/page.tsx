import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import PropertyCard from "@/components/property-card";
import { dummyProperties } from "@/lib/dummy-data";
import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="py-20 md:py-32 bg-secondary/50">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold font-headline text-primary tracking-tight">
            Your Home, Your Roommates, Your Choice.
          </h1>
          <p className="mt-4 text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto">
            The trusted platform connecting students with safe, affordable campus housing. Find your perfect crib and compatible roommates today.
          </p>
          <div className="mt-8 max-w-2xl mx-auto flex gap-2">
            <Input
              type="search"
              placeholder="Search by location, price, or room type..."
              className="flex-grow h-12 text-base"
            />
            <Button size="lg" className="h-12 bg-accent hover:bg-accent/90">
              <Search className="h-5 w-5 mr-2" />
              Search
            </Button>
          </div>
        </div>
      </section>

      {/* Property Listings Section */}
      <section id="properties" className="py-16 md:py-24">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold font-headline text-center mb-12">
            Featured Properties
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dummyProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button size="lg" variant="outline" asChild>
              <Link href="/properties">
                View All Properties
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
