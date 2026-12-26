"use client";
import { formatDistanceToNow } from "date-fns/formatDistanceToNow";
import { Clock, MoreVertical, X } from "lucide-react";
import Link from "next/link";
import React, { Suspense, useEffect, useState } from "react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { Button } from "./ui/button";

interface HistoryItem {
  _id: string;
  videoid: string;
  viewer: string;
  watchedon: string;

  video: {
    _id: string;
    videotitle: string;
    videochanel: string;
    views: number;
    createdAt: string;
  };
}

const HistoryContent = () => {
  const user = {
    id: "1",
    name: "Sam will",
    email: "john@example.com",
    image: "https://github.com/shadcn.png?height=32&width=32",
    channelname: "zero's studios",
  };

  const [history, setHistory] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
const videos = "/video/vdo.mp4";
  useEffect(() => {
    if (user) {
      loadHistory();
    } else {
      setLoading(true);
    }
  }, [user]);

  const loadHistory = async () => {
    if (!user) return;
    try {
      const historyData = [
        {
          id: "h1",
          videoid: "1",
          viewer: user.id,
          watchedon: new Date(Date.now() - 3600000).toISOString(),
          video: {
            _id: "1",
            videotitle: "Amazing Nature Documentary",
            videochanel: "Nature Channel",
            views: 45000,
            createdAt: new Date().toISOString(),
          },
        },

        {
          _id: "h2",
          videoid: "2",
          viewer: user.id,
          watchedon: new Date(Date.now() - 7200000).toISOString(),
          video: {
            id: "2",
            videotitle: "Cooking Tutorial: Perfect Pasta",
            videochanel: "Chef's Kitchen",
            views: 23000,
            createdAt: new Date(Date.now() - 86400000).toISOString(),
          },
        },
      ];
      setHistory(historyData);
    } catch (error) {
      console.error("Error loading history:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleRemoveFromHistory = async (historyId: string) => {
    try {
      console.log("Removing from history:", historyId);
      setHistory((prevHistory) =>
        prevHistory.filter((item) => item._id !== historyId),
      );
    } catch (error) {
      console.error("Error removing from history:", error);
    }

    if (!user) {
      return (
        <div>
          <Clock className="w-6 h-6" />
          <h2 className="text-lg capitalize ">keep track of what you watch</h2>
          <p>watch histort isn't avaiable if your signOut</p>
        </div>
      );
    }

    if (loading) {
      return <div>Loading...</div>;
    }

    if (history.length === 0) {
      return (
        <div>
          <Clock />
          <h2 className="text-lg capitalize ">NO Watch History Yet</h2>
          <p className="text-lg capitalize ">videos will apper Here</p>
        </div>
      );
    }
  };

  return <div>

    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <p className="text-sm text-gray-600">{history.length} videos</p>
      </div>

      <div className="space-y-4">
        {history.map((item) => (
          <div key={item._id} className="flex gap-4 group">
            <Link href={`/watch/${item.videoid._id}`} className="shrink-0">
              <div className="relative w-40 aspect-video bg-gray-100 rounded overflow-hidden">
                <video
                  src={videos}
                  className="object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
            </Link>

            <div className="flex-1 min-w-0">
              <Link href={`/watch/${item.videoid._id}`}>
                <h3 className="font-medium text-sm line-clamp-2 group-hover:text-blue-600 mb-1">
                  {item.videoid.videotitle}
                </h3>
              </Link>
              <p className="text-sm text-gray-600">
                {item.videoid.videochanel}
              </p>
              <p className="text-sm text-gray-600">
                {item.videoid.views.toLocaleString()} views •{" "}
                {formatDistanceToNow(new Date(item.videoid.createdAt))} ago
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Added {formatDistanceToNow(new Date(item.createdAt))} ago
              </p>
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger>
                <Button
                  variant="ghost"
                  size="icon"
                  className="opacity-0 group-hover:opacity-100"
                >
                  <MoreVertical className="w-4 h-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem
                  onClick={() => handleRemoveFromHistory(item._id)}
                >
                  <X className="w-4 h-4 mr-2" />
                  Remove from watch history
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        ))}
      </div>
    </div>
  

  </div>;
};

export default HistoryContent;
