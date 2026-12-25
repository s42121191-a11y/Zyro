import { Suspense } from "react";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";

export default function WatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-dvh">
     
      <div className="sticky top-0 z-20 bg-background/90 backdrop-blur-sm">
        <Header />
      </div>

      <div className="flex flex-1 overflow-hidden">
       
        <aside className="w-54 shrink-0 border-r ">
          <Sidebar />
        </aside>

      
        <main className="flex-1 overflow-y-auto relative">
          <Suspense
            fallback={
              <div className="h-96 animate-pulse rounded-lg bg-gray-800" />
            }
          >
            {children}
          </Suspense>
        </main>
      </div>
    </div>
  );
}
