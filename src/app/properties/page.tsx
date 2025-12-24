'use client';

import { useState } from 'react';
import PropertyCard from "@/components/property-card";
import { dummyProperties } from "@/lib/dummy-data";
import { Button } from "@/components/ui/button";

const ITEMS_PER_PAGE = 3;

export default function AllPropertiesPage() {
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const handleLoadMore = () => {
    setVisibleCount((prevCount) => prevCount + ITEMS_PER_PAGE);
  };

  const visibleProperties = dummyProperties.slice(0, visibleCount);
  const canLoadMore = visibleCount < dummyProperties.length;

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
        {visibleProperties.map((property) => (
          <PropertyCard key={property.id} property={property} />
        ))}
      </div>
       {canLoadMore && (
        <div className="text-center mt-12">
            <Button size="lg" onClick={handleLoadMore}>
              Load More
            </Button>
        </div>
       )}
    </div>
  );
}
