"use client";
import {
  Home,
  Compass,
  PlaySquare,
  Clock,
  ThumbsUp,
  History,
  User,
} from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";
import { Button } from "./ui/button";

const sidebar = () => {
  const user = {
    id: "1",
    name: "Sam will",
    email: "john@example.com",
    image: "https://github.com/shadcn.png?height=32&width=32",
    channelname: "zero's studios",
  };

  return (
    <aside>
      <nav className=" w-54 tracking-wider flex flex-col gap-2 p-2 ">
        <Link href="/">
          <Button variant="ghost" className="w-full justify-start ">
            <Home className="w-5 h-5 mr-3" />
            Home
          </Button>
        </Link>
        <Link href="/explore">
          <Button variant="ghost" className="w-full justify-start">
            <Compass className="w-5 h-5 mr-3" />
            Explore
          </Button>
        </Link>
        <Link href="/subscriptions">
          <Button variant="ghost" className="w-full justify-start">
            <PlaySquare className="w-5 h-5 mr-3" />
            Subscriptions
          </Button>
        </Link>

        {user && (
          <>
            <div className="  border-t  pt-2 flex flex-col  gap-2 mt-2">
              <Link href="/history">
                <Button variant="ghost" className="w-full justify-start">
                  <History className="w-5 h-5 mr-3" />
                  History
                </Button>
              </Link>
              <Link href="/liked">
                <Button variant="ghost" className="w-full justify-start">
                  <ThumbsUp className="w-5 h-5 mr-3" />
                  Liked videos
                </Button>
              </Link>
              <Link href="/watch-later">
                <Button variant="ghost" className="w-full justify-start ">
                  <Clock className="w-5 h-5 mr-3" />
                  Watch later
                </Button>
              </Link>

              <Link href={`/channel${user.id}`}>
                <Button variant="ghost" className="w-full justify-start">
                  <Clock className="w-5 h-5 mr-3" />
                  Your Channel
                </Button>
              </Link>
            </div>
          </>
        )}
      </nav>
    </aside>
  );
};

export default sidebar;
