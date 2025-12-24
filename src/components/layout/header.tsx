"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Menu, LayoutGrid, DollarSign, Settings, LogOut, Home, Users, PlusCircle } from 'lucide-react';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '../ui/sheet';
import { VisuallyHidden } from '../ui/visually-hidden';
import { useState } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Properties', href: '/properties', icon: Home },
    { label: 'Roommate Finder', href: '/roommate-finder', icon: Users },
    { label: 'List a Property', href: '/list-property', icon: PlusCircle, mobileOnly: true },
  ];

  const userMenuItems = [
    { label: 'Profile', href: '#', icon: LayoutGrid },
    { label: 'Bookings', href: '#', icon: DollarSign },
    { label: 'Settings', href: '#', icon: Settings },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <div className="md:hidden">
          <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm pr-0">
              <SheetHeader>
                <SheetTitle>
                  <VisuallyHidden>Main Navigation</VisuallyHidden>
                </SheetTitle>
              </SheetHeader>
              <Link href="/" className="mr-6 flex items-center space-x-2 px-6" onClick={handleLinkClick}>
                <span className="font-bold text-xl font-headline inline-block text-primary">YourCampus</span>
              </Link>
              <div className="mt-8 flex flex-col space-y-2">
                {navItems.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    className="flex items-center gap-4 px-6 py-3 text-lg font-medium text-foreground/70 transition-colors hover:text-primary hover:bg-muted"
                    onClick={handleLinkClick}
                  >
                    <item.icon className="h-5 w-5" />
                    {item.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex flex-1 items-center md:gap-6">
          <Link href="/" className="flex items-center space-x-2 md:ml-0 ml-4">
              <span className="font-bold font-headline inline-block text-2xl tracking-tight text-primary">YourCampus</span>
          </Link>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            {navItems.filter(item => !item.mobileOnly).map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="transition-colors hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
        
        {/* Actions & User Menu */}
        <div className="flex flex-shrink-0 items-center justify-end space-x-4">
           <Button className="hidden sm:inline-flex bg-accent hover:bg-accent/90" asChild>
            <Link href="/list-property">List a Property</Link>
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src="https://picsum.photos/seed/user-avatar-1/100/100" alt="User Avatar" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end" forceMount>
              <DropdownMenuLabel className="font-normal">
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">John Doe</p>
                  <p className="text-xs leading-none text-muted-foreground">
                    johndoe@example.com
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              {userMenuItems.map((item) => (
                <DropdownMenuItem key={item.label} asChild>
                    <Link href={item.href}>
                        <item.icon className="mr-2 h-4 w-4" />
                        <span>{item.label}</span>
                    </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Log out</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}
