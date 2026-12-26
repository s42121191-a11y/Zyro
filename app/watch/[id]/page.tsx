'use client';
import Videoplayer from "@/components/videoplayer";
import Videoinfo from "@/components/videoinfo";
import { useParams } from "next/navigation";
import { Suspense } from "react";
import React, { useMemo } from "react";
import Comments from "@/components/comments";
import RelatedVideos from "@/components/relatedvideos";

const index = () => {
  const params = useParams();
  const id = params.id;

  const relatedVideos = [
    {
      _id: "1",
      videotitle: "Amazing Nature Documentary",
      filename: "nature-doc.mp4",
      filetype: "video/mp4",
      filepath: "/videos/nature-doc.mp4",
      filesize: "500MB",
      videochanel: "Nature Channel",
      Like: 1150,
      Dislike: 50,
      views: 45000,
      uploader: "nature_lover",
      createdAt: new Date().toISOString(),
    },
    {
      _id: "2",
      videotitle: "Cooking Tutorial: Perfect Pasta",
      filename: "pasta-tutorial.mp4",
      filetype: "video/mp4",
      filepath: "/videos/pasta-tutorial.mp4",
      filesize: "300MB",
      videochanel: "Chef's Kitchen",
      Like: 890,
      Dislike: 20,
      views: 23000,
      uploader: "chef_master",
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
  ];

  const video = useMemo(() => {
    const stringid = Array.isArray(id) ? id[0] : id;
    return relatedVideos.find((video) => video._id === stringid);
  }, [id]);

  if (!video) {
    return <div>Video Not Founded....</div>;
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <Videoplayer video={video} />
            <Videoinfo video={video} />
            <Comments videoId={id} />
          </div>
          <div className="space-y-4">
            <RelatedVideos videos={relatedVideos} />
          </div>
        </div>
      </div>
    </div>

  );
};

export default index;



    // <div className="min-h-screen bg-white">
    //   <div className="w-7xl mx-auto p-4">
    //     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
    //       <div className="flex flex-col w-3xl gap-4 overflow-clip">
    //         <Suspense fallback={<div>Loading...</div>}>
    //           <Videoplayer video={video} />
    //           <Videoinfo video={video}/>
    //            <Comments videoId={id}/>
    //         </Suspense>
    //       </div>
    //       <div className="space-y-4">
    //         <RelatedVideos videos={relatedVideos}/>
    //       </div>
    //     </div>
    //   </div>
    // </div>