
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <Loader2 className="h-12 w-12 animate-spin text-primary" />
          <div className="absolute inset-0 h-12 w-12 animate-ping rounded-full border-2 border-primary/20"></div>
        </div>
        <p className="text-lg font-medium text-primary animate-pulse font-headline">
          Loading YourCampus...
        </p>
      </div>
    </div>
  );
}
