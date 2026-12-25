"use client";
import { formatDistanceToNow } from "date-fns";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import Link from "next/link";
import { useState, useEffect } from 'react'


const Videocard = ({ video }: any) => {
  const videos = "/videos/vdo.mp4";
  const [timeago,setTimeago]=useState('')
 
  useEffect(()=>{
    if (video.createdAt) {
      setTimeago(formatDistanceToNow(new Date(video.createdAt)) + ' ago')
    }
  }, [video.createdAt])

  return (
    <Link href={`/watch/${video?._id}`} className="group">
      <div className="space-y-3">
        <div className="relative aspect-video rounded-lg bg-gray-100  overflow-hidden">
          <video
            src={videos}
            className="object-cover group-hover:scale-105 transition-transform duration-300 ease-in-out"
          />

          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-3 py-0.5 tracking-wider rounded">
            10:20
          </div>
        </div>

        <div className="flex gap-3">
          <Avatar className="w-10 h-10 shrink-0">
            <AvatarFallback>{video.videochanel[0]}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-sm tracking-wide line-clamp-2 group-hover:text-blue-800">
              {video.videotitle}
            </h3>
            <p className="text-sm text-gray-600 mt-1">{video.videochannel}</p>
            <p className="text-sm text-gray-600">
              {(video.views ?? 0).toLocaleString()} views{" "}
              {timeago} ago
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Videocard;
