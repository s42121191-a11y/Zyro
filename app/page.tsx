"use client";
import Header from "@/components/header";
import Sidebar from "@/components/sidebar";
import Categorytab from "../components/category_tab";
import Videogrid from "@/components/videogrid";
import { Suspense } from "react";

const Home = () => {
  return (
    <div className="flex flex-col h-dvh overflow-hidden">
      <Header />

      <div className=" flex flex-1 min-h-0">
        <aside className="w-54 overflow-x-hidden shrink-0 border-r overflow-y-auto">
          <Suspense fallback={<div>..</div>}>
            <Sidebar />
          </Suspense>
        </aside>

        <main className="flex-1 m-5 min-w-0 overflow-y-auto">
          <Categorytab />
          <Suspense fallback={<div>loading videos....</div>}>
            <Videogrid />
          </Suspense>
        </main>
      </div>
    </div>
  );
};

export default Home;
