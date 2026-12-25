import {
  ThumbsDownIcon,
  Share,
  ThumbsUpIcon,
  Download,
  MoreHorizontal,
} from "lucide-react";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Button } from "./ui/button";
import { useEffect, useState } from "react";
import { formatDistanceToNow } from "date-fns/formatDistanceToNow";

const videoinfo = ({ video }: any) => {
  const user = {
    id: "1",
    name: "Sam will",
    email: "john@example.com",
    image: "https://github.com/shadcn.png?height=32&width=32",
    channelname: "zero's studios",
  };
  const [Like, SetLike] = useState(video.Like || 0);
  const [Dislike, SetDisLike] = useState(video.Dislike || 0);
  const [isliked, SetIsLiked] = useState(false);
  const [isdisliked, SetIsDisLiked] = useState(false);
  const [showfulldiscription, SetShowFullDiscription] = useState(false);

  useEffect(() => {
    SetLike(video.Like || 0);
    SetDisLike(video.Dislike || 0);
    SetIsLiked(false);
    SetIsDisLiked(false);
  }, [video]);

  const handlelike = () => {
    if (!user) return;
    if (isliked) {
      SetLike((prev: any) => prev - 1);
      SetIsLiked(false);
    } else {
      SetLike((prev: any) => prev + 1);
      SetIsLiked(true);
    }
    if (isdisliked) {
      SetDisLike((prev: any) => prev - 1);
      SetIsDisLiked(false);
    }
  };

  const handleDislike = () => {
    if (!user) return;
    if (isdisliked) {
      SetDisLike((prev: any) => prev - 1);
      SetIsDisLiked(false);
    } else {
      SetDisLike((prev: any) => prev + 1);
      SetIsDisLiked(true);
    }
    if (isliked) {
      SetLike((prev: any) => prev - 1);
      SetIsLiked(false);
    }
  };

  return (
    <div className="space-y-5">
      <h1 className="text-xl font-semibold">{video.videotitle}</h1>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4 ">
          <Avatar className="w-10 h-10">
            <AvatarFallback>{video.videotitle[0]}</AvatarFallback>
          </Avatar>

          <div>
            <h3>{video.videochanel}</h3>
            <p>6.9M Subscribers</p>
          </div>

          <Button
            variant="default"
            size="lg"
            className="ml-4 rounded-full tracking-wider"
          >
            Subscribe
          </Button>
        </div>

        <div className="flex items-center gap-2 tracking-wide">
          <div className="flex items-center bg-gray-200 rounded-full">
            <Button
              onClick={handlelike}
              variant="ghost"
              size="lg"
              className="rounded-l-full"
            >
              <ThumbsUpIcon
                className={`w-5 h-5 mr-2 ${
                  isliked ? "fill-black text-black" : ""
                }`}
              />
              {Like.toLocaleString()}
            </Button>
            <div>
              <Button
                onClick={handleDislike}
                variant="ghost"
                size="lg"
                className="rounded-l-full"
              >
                <ThumbsDownIcon
                  className={`w-5 h-5 mr-2 ${
                    isdisliked ? "fill-black text-black" : ""
                  }`}
                />
                {Dislike.toLocaleString()}
              </Button>
            </div>
          </div>
          <Button
            variant="ghost"
            size="lg"
            className="bg-gray-200 rounded-full"
          >
            <Share className="w-5 h-5 mr-2" />
            Share
          </Button>
          <Button
            variant="ghost"
            size="lg"
            className="bg-gray-200 rounded-full"
          >
            <Download className="w-5 h-5 mr-2" />
            Download
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="bg-gray-200 rounded-full"
          >
            <MoreHorizontal className="w-5 h-5" />
          </Button>
        </div>
      </div>

      <div
        className={`bg-gray-200  rounded-md tracking-wide p-2 text-sm mb-0 ${showfulldiscription ? "" : "line-clamp-1"}`}
      >
        <div className="flex gap-4 text-sm font-bold tracking-wide mb-2">
          <span>{video.views.toLocaleString()} views</span>
          <span>{formatDistanceToNow(new Date(video.createdAt))} ago</span>
        </div>

        <p className="leading-relaxed text-sm capitalize p-1">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aut culpa
          porro maiores fuga dolorem dolorum a rerum facere officiis cumque
          ullam, natus repudiandae voluptatibus blanditiis iusto at autem
          voluptatum officia ratione ab. Quisquam obcaecati non, iure in illum
          quidem voluptates alias sit, vero saepe ad ab esse, quas quam ducimus.
        </p>
      </div>
      <Button
        variant="ghost"
        size="lg"
        className="mt-1 p-1.5 h-auto font-medium tracking-wider"
        onClick={() => SetShowFullDiscription(!showfulldiscription)}
      >
        {showfulldiscription ? "Show less" : "Show more"}
      </Button>
    </div>
  );
};

export default videoinfo;
