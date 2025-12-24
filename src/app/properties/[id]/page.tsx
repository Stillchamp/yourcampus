'use client';

import { dummyProperties } from '@/lib/dummy-data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { BedDouble, MapPin, Star, ShieldCheck, CalendarCheck, Send, MessageSquare, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { use } from 'react';
import { Separator } from '@/components/ui/separator';

export default function PropertyDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const property = dummyProperties.find((p) => p.id === resolvedParams.id);
  const { toast } = useToast();

  if (!property) {
    notFound();
  }

  const availabilityClasses = {
    available: 'bg-green-100 text-green-800 border-green-200',
    booked: 'bg-yellow-100 text-yellow-800 border-yellow-200',
    rented: 'bg-red-100 text-red-800 border-red-200',
  };
  
  const handleBookInspection = () => {
    toast({
        title: 'Inspection Booked!',
        description: `Your request to inspect "${property.title}" has been sent to the agent.`,
    });
  }
  
  const renderStars = (rating: number) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <Star
          key={i}
          className={cn(
            'w-4 h-4',
            i <= rating ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'
          )}
        />
      );
    }
    return stars;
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

            {/* Reviews Section */}
            {property.reviews && property.reviews.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageCircle className="mr-2 h-6 w-6 text-primary"/>
                    Past Tenant Reviews
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  {property.reviews.map((review, index) => (
                    <div key={review.id}>
                      <div className="flex items-start gap-4">
                        <Avatar className="h-12 w-12 border-2 border-primary/10">
                          <AvatarImage src={review.avatarUrl} alt={review.name} />
                          <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-bold">{review.name}</p>
                              <p className="text-xs text-muted-foreground">{review.date}</p>
                            </div>
                            <div className="flex items-center gap-1">
                              {renderStars(review.rating)}
                            </div>
                          </div>
                          <p className="mt-2 text-muted-foreground">{review.comment}</p>
                        </div>
                      </div>
                      {index < property.reviews!.length - 1 && <Separator className="mt-6" />}
                    </div>
                  ))}
                </CardContent>
              </Card>
            )}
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
                    <Dialog>
                        <DialogTrigger asChild>
                            <Button className="w-full mt-6 h-12 text-lg bg-accent hover:bg-accent/90">
                                <MessageSquare className="mr-2 h-5 w-5" />
                                Contact Agent
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Chat with {property.agent.name}</DialogTitle>
                                <DialogDescription>
                                    Ask questions or book an inspection for "{property.title}".
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4 py-4">
                                <div className="p-4 bg-muted/50 rounded-lg min-h-[200px] flex flex-col justify-end">
                                    <p className="text-sm p-2 rounded-lg bg-primary text-primary-foreground self-start max-w-[80%]">
                                        Hi {property.agent.name}, I'm interested in the "{property.title}" listing. Is it still available?
                                    </p>
                                </div>
                                <div className="relative">
                                    <Textarea placeholder="Type your message..." className="pr-12" />
                                    <Button size="icon" variant="ghost" className="absolute top-1/2 right-2 -translate-y-1/2">
                                        <Send className="h-5 w-5 text-muted-foreground" />
                                    </Button>
                                </div>
                            </div>
                            <AlertDialog>
                                <AlertDialogTrigger asChild>
                                    <Button className="w-full">
                                        <CalendarCheck className="mr-2 h-5 w-5" />
                                        Book Inspection
                                    </Button>
                                </AlertDialogTrigger>
                                <AlertDialogContent>
                                    <AlertDialogHeader>
                                        <AlertDialogTitle>Confirm Inspection Booking</AlertDialogTitle>
                                        <AlertDialogDescription>
                                            A non-refundable fee of ₦1,000 is required to book an inspection. This is to ensure only serious inquiries are made. Do you want to proceed?
                                        </AlertDialogDescription>
                                    </AlertDialogHeader>
                                    <AlertDialogFooter>
                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                        <AlertDialogAction onClick={handleBookInspection}>
                                            Pay ₦1,000 & Book
                                        </AlertDialogAction>
                                    </AlertDialogFooter>
                                </AlertDialogContent>
                            </AlertDialog>
                        </DialogContent>
                    </Dialog>
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
