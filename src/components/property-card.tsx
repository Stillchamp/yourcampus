import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { BedDouble, MapPin, Star, ShieldCheck } from 'lucide-react';
import type { Property } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { cn } from '@/lib/utils';
import Link from 'next/link';

type PropertyCardProps = {
  property: Property;
};

export default function PropertyCard({ property }: PropertyCardProps) {
  const availabilityClasses = {
    available: 'bg-green-100 text-green-800 border-green-200',
    booked: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    rented: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <Card className="overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 group">
      <CardContent className="p-0">
        <div className="relative">
          <Link href={`/properties/${property.id}`}>
            <Image
              src={property.images[0]}
              alt={property.title}
              width={600}
              height={400}
              className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300"
              data-ai-hint={property.imageHints[0]}
            />
          </Link>
          {property.verified && (
            <Badge variant="secondary" className="absolute top-3 right-3 bg-primary/80 text-primary-foreground backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 mr-1" />
              Verified
            </Badge>
          )}
           <Badge variant="outline" className={cn("absolute top-3 left-3", availabilityClasses[property.availability] || 'bg-gray-100 text-gray-800')}>
                {property.availability.charAt(0).toUpperCase() + property.availability.slice(1)}
            </Badge>
          <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
             <h3 className="text-xl font-bold font-headline text-white truncate">{property.title}</h3>
          </div>
        </div>
        
        <div className="p-4 space-y-4">
          <div>
             <p className="text-2xl font-bold text-accent">
                ₦{property.price.toLocaleString()}
                <span className="text-sm font-normal text-muted-foreground">/year</span>
            </p>
          </div>

          <div className="flex items-center text-muted-foreground text-sm gap-4">
            <div className="flex items-center gap-1.5" title="Location">
              <MapPin className="w-4 h-4 text-accent" />
              <span>{property.location}</span>
            </div>
            <div className="flex items-center gap-1.5" title="Rooms">
              <BedDouble className="w-4 h-4 text-accent" />
              <span>{property.rooms} Room(s)</span>
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center gap-2">
                <Avatar className="h-9 w-9">
                    <AvatarImage src={property.agent.avatarUrl} alt={property.agent.name} />
                    <AvatarFallback>{property.agent.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                    <p className="text-sm font-medium">{property.agent.name}</p>
                    <div className="flex items-center gap-1">
                        <Star className="w-3.5 h-3.5 text-yellow-500 fill-yellow-500" />
                        <span className="text-xs text-muted-foreground font-medium">{property.agent.rating} rating</span>
                    </div>
                </div>
            </div>
            <Button asChild variant="outline" size="sm">
              <Link href={`/properties/${property.id}`}>View Details</Link>
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
