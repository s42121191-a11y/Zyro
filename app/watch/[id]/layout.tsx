import { Suspense } from "react";
import Sidebar from "@/components/sidebar";
import Header from "@/components/header";
import Categorytab from "@/components/category_tab";

export default function WatchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col h-dvh overflow-hidden">
      <Header />
      <div className="flex h-dvh">
        <aside className="w-54 overflow-x-hidden shrink-0 border-r overflow-y-auto">
          <Sidebar />
        </aside>

        <main>
          {/* <div className="flex-1 m-5 overflow-y-auto bg-transparent">  <Categorytab /></div> */}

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
