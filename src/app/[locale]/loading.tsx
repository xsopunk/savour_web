import { Skeleton } from "@/components/ui/Skeleton";
import { Navbar } from "@/components/layout/Navbar";

export default function Loading() {
  return (
    <main className="min-h-screen bg-neutral-950">
      {/* 
        We include the Navbar here (even though it's in layout) 
        because loading.tsx replaces the page content, 
        but usually layout persists. 
        However, to prevent layout shift if the layout itself is suspending,
        renders are smoother if loading.tsx matches the visual structure.
      */}
      
      {/* Mock Hero Section */}
      <div className="relative pt-32 pb-20 md:pt-48 md:pb-32 container px-6">
        <div className="max-w-4xl space-y-8">
            {/* Badge */}
            <Skeleton className="h-8 w-32 rounded-full border border-white/20 bg-white/5" />
            
            {/* Title */}
            <div className="space-y-4">
                <Skeleton className="h-16 md:h-24 w-3/4" />
                <Skeleton className="h-16 md:h-24 w-1/2" />
            </div>

            {/* Description */}
            <div className="space-y-3 pt-4">
                <Skeleton className="h-6 w-full max-w-2xl" />
                <Skeleton className="h-6 w-5/6 max-w-xl" />
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-4">
                <Skeleton className="h-14 w-40 rounded-full" />
                <Skeleton className="h-14 w-40 rounded-full" />
            </div>
        </div>
      </div>

      {/* Mock Grid Section */}
      <div className="container px-6 py-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               <Skeleton className="h-64 rounded-2xl" />
               <Skeleton className="h-64 rounded-2xl" />
               <Skeleton className="h-64 rounded-2xl" />
          </div>
      </div>
    </main>
  );
}
