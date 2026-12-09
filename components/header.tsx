"use client";
import { Bell, Ghost, Menu, Mic, Search, User, VideoIcon } from "lucide-react";
import Link from "next/link";
import { Button } from "./ui/button";
import { Input } from "./ui/input";

import { useState } from "react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
// import Channeldialogue from "./channeldialogue";
// import { useRouter } from "next/router";
// import { useUser } from "@/lib/AuthContext";

const Header = () => {
  const user ={
    id: "1",
    name: "Sam will",
    email: "john@example.com",
    image: "https://github.com/shadcn.png?height=32&width=32",
    channelname: "zero's studios",
  };
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="flex justify-between px-4 mt-0.5 py-2  bg-white border-b-2">
      <div className="flex items-center gap-2">
        <Button variant="outline" size="lg">
          <Menu className="w-6 h-6" />
        </Button>
        <Link href="/" className="flex items-center">
          <div className=" p-1 rounded mr-1 mt-1">
            <svg
              width="40"
              height="40"
              viewBox="0 110 400 400"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M164.3 109.742C138.519 112.287 116.849 131.393 111.398 156.392C110.012 162.731 109.789 167.82 109.789 191.524C109.789 210.184 109.923 215.54 110.37 215.808C110.638 215.987 119.395 216.165 129.761 216.21C144.015 216.299 148.706 216.165 149.064 215.764C149.332 215.451 149.555 206.121 149.644 190.497L149.779 165.721L150.851 163.266C153.264 157.82 156.302 154.695 161.396 152.24C163.183 151.392 165.908 150.544 167.472 150.276C171.628 149.695 267.513 149.785 267.513 150.41C267.513 150.678 263.224 155.186 258.041 160.499C220.062 198.934 204.647 214.469 178.062 241.164C132.085 287.278 131.236 288.171 125.07 296.429C116.581 307.768 112.247 317.857 110.459 330.624C107.957 348.346 113.721 367.944 125.293 381.068C134.632 391.737 146.338 398.567 159.876 401.424C167.338 402.942 174.576 403.076 260.587 402.853C350.486 402.674 347.983 402.719 355.981 400.621C370.726 396.692 383.683 387.318 392.262 374.327C396.909 367.319 398.875 363.033 400.796 355.578C402.673 348.436 402.852 345.4 403.12 315.669C403.298 289.912 403.254 286.965 402.628 286.742C401.601 286.341 364.783 286.43 364.158 286.832C363.711 287.099 363.577 293.885 363.488 315.937C363.354 342.766 363.309 344.864 362.505 346.963C360.717 351.694 356.115 356.962 351.737 359.149C350.754 359.64 348.564 360.444 346.866 360.98L343.828 361.917H256.521C194.46 361.917 168.589 361.783 166.891 361.426C160.77 360.132 154.202 355.444 151.968 350.712C150.091 346.829 149.913 345.98 149.644 341.115C149.332 333.883 150.672 329.24 154.962 322.812C156.838 320 179.581 296.653 213.002 263.261C221.938 254.333 346.732 128.714 356.607 118.76C361.254 114.028 364.962 110.055 364.828 109.921C364.426 109.519 168.366 109.34 164.3 109.742Z"
                fill="black"
              ></path>
              <path
                d="M399.858 120.277C398.473 121.706 393.424 126.884 388.643 131.795C375.552 145.231 361.879 159.115 329.173 192.283C312.819 208.844 292.222 229.736 283.375 238.709C274.528 247.682 257.683 264.69 245.887 276.52C234.136 288.349 224.351 298.26 224.172 298.527C223.994 298.795 217.292 305.625 209.294 313.661C201.251 321.741 194.683 328.437 194.683 328.615C194.683 328.749 212.332 328.883 233.913 328.883H273.143L296.779 304.911C309.826 291.697 325.285 275.984 331.183 270.002C337.081 263.976 350.173 250.717 360.271 240.495C387.66 212.907 402.181 198.086 402.494 197.506C403.03 196.568 403.343 118.224 402.852 117.911C402.584 117.777 401.243 118.804 399.858 120.277Z"
                fill="black"
              ></path>
            </svg>
          </div>
          <span className="text-xl font-bold">Zyro</span>
          <span className="text-xs text-gray-400 ml-1 ">IN</span>
        </Link>
      </div>

      <form className="flex items-center gap-4">
        <div className="flex flex-1">
          <Input
            type="search"
            placeholder="search videos ..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className=" w-100 h-9 rounded-l-full p-4 focus-visible:ring-0"
          />{" "}
          <Button
            variant="outline"
            type="submit"
            size="lg"
            className="rounded-r-full border-l-0 p-4 "
          >
            <Search className="w-5 h-5" />
          </Button>
        </div>

        <Button type="submit" variant="outline" size="lg">
          <Mic className="w-5 h-5" />
        </Button>
      </form>

      <div className="flex items-center gap-3 ">
        {user ? (
          <>
            <Button variant="outline" size="lg">
              <VideoIcon className="w-6 h-6" />
            </Button>
            <Button variant="outline" size="lg">
              <Bell className="w-6 h-6" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger className="w-8 h-8 rounded-full">
                <Avatar className="cursor-pointer">
                  <AvatarImage src={user.image} alt={user.name} />
                  <AvatarFallback>
                    {user.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
              </DropdownMenuTrigger>

              <DropdownMenuContent
                className="w-50 flex flex-col gap-1 items-start p-2  m-2 "
                align="end"
              >
                <DropdownMenuItem>
                  <Link href={`/channel/${user.id}`}>Your Channel</Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/history">History</Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/liked-videos">Liked Videos</Link>
                </DropdownMenuItem>

                <DropdownMenuItem>
                  <Link href="/watch-later">Watch Later</Link>
                </DropdownMenuItem>

                {/* <DropdownMenuSeparator /> */}
                <hr />
                <DropdownMenuItem className="text-red-600 tracking-wider">
                  SIGN OUT
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </>
        ) : (
          <>
            <Button variant='default' size="lg">
              <User /> SIGN IN
            </Button>
          </>
        )}
      </div>
    </header>
  );
};

export default Header;
