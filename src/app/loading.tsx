import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/80 backdrop-blur-md">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          {/* Main Spinner */}
          <Loader2 className="h-16 w-16 animate-spin text-primary transition-colors" />
          
          {/* Outer Ring Animation */}
          <div className="absolute inset-0 h-16 w-16 animate-ping rounded-full border-4 border-primary/30"></div>
        </div>
        
        <div className="text-center space-y-2">
          <p className="text-2xl font-bold text-primary animate-pulse font-headline tracking-tight">
            YourCampus
          </p>
          <p className="text-sm font-medium text-muted-foreground animate-pulse">
            Finding your perfect crib...
          </p>
        </div>
      </div>
    </div>
  );
}
