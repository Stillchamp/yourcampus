import { dummyProperties } from '@/lib/dummy-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { BedDouble, MapPin, Star, ShieldCheck, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

export default function PropertyDetailPage({ params }: { params: { id: string } }) {
  const property = dummyProperties.find((p) => p.id === params.id);

  if (!property) {
    notFound();
  }

  const availabilityClasses = {
    available: 'bg-green-100 text-green-800 border-green-200',
    booked: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    rented: 'bg-red-100 text-red-800 border-red-200',
  };

  return (
    <div className="container mx-auto py-12 md:py-16">
      <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
        <div className="md:col-span-2">
          {/* Image Carousel */}
          <Card className="overflow-hidden mb-6">
            <Carousel className="w-full">
              <CarouselContent>
                {property.images.map((img, index) => (
                  <CarouselItem key={index}>
                    <div className="relative h-64 md:h-[450px]">
                      <Image
                        src={img}
                        alt={`${property.title} - image ${index + 1}`}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
                        data-ai-hint={property.imageHints[index]}
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="absolute left-4" />
              <CarouselNext className="absolute right-4" />
            </Carousel>
          </Card>

          {/* Property Info */}
          <div className="space-y-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary">{property.title}</h1>
                    <div className="flex items-center text-muted-foreground text-sm gap-4 mt-2">
                        <div className="flex items-center gap-1.5" title="Location">
                            <MapPin className="w-4 h-4 text-accent" />
                            <span>{property.location}</span>
                        </div>
                        <div className="flex items-center gap-1.5" title="Rooms">
                            <BedDouble className="w-4 h-4 text-accent" />
                            <span>{property.rooms} Room(s)</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {property.verified && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                            <ShieldCheck className="w-4 h-4 mr-1" />
                            Verified
                        </Badge>
                    )}
                    <Badge variant="outline" className={cn(availabilityClasses[property.availability] || 'bg-gray-100 text-gray-800')}>
                        {property.availability.charAt(0).toUpperCase() + property.availability.slice(1)}
                    </Badge>
                </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Description</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{property.description}</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Sidebar */}
        <div className="md:col-span-1 space-y-6">
            <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle className="text-center text-2xl">
                         <span className="text-3xl font-bold text-accent">₦{property.price.toLocaleString()}</span>
                         <span className="text-base font-normal text-muted-foreground">/year</span>
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="font-headline text-lg text-center mb-4">Agent Information</p>
                    <div className="flex flex-col items-center text-center gap-4 border p-4 rounded-lg">
                        <Avatar className="h-20 w-20">
                            <AvatarImage src={property.agent.avatarUrl} alt={property.agent.name} />
                            <AvatarFallback>{property.agent.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div>
                            <p className="font-bold text-lg">{property.agent.name}</p>
                            <div className="flex items-center justify-center gap-1 mt-1">
                                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                                <span className="text-sm text-muted-foreground font-medium">{property.agent.rating} rating</span>
                            </div>
                        </div>
                    </div>
                    <Button asChild className="w-full mt-6 h-12 text-lg bg-accent hover:bg-accent/90">
                      <Link href={`mailto:${property.agent.email}?subject=Inquiry about ${property.title}`}>
                        <Phone className="mr-2 h-5 w-5" />
                        Contact Agent
                      </Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
