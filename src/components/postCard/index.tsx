import { useUserAuth } from "@/context/userAuthContext";
import { DocumentResponse } from "@/types";
import * as React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../ui/card";
import { HeartIcon, MessageCircle, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { updateLikesOnPost } from "@/repository/post.service";

interface IPostCardProps {
  data: DocumentResponse;
  onDelete?: (postId: string) => void;
  showDeleteButton?: boolean;
}

const PostCard: React.FunctionComponent<IPostCardProps> = ({ data, onDelete, showDeleteButton = false }) => {
  const { user } = useUserAuth();
  const isOwner = user?.uid === data.userId;
  const [likesInfo, setLikesInfo] = React.useState<{
    likes: number;
    isLike: boolean;
  }>({
    likes: data.likes!,
    isLike: data.userlikes?.includes(user!.uid) ? true : false,
  });

  const updateLike = async (isVal: boolean) => {
    setLikesInfo({
      likes: isVal ? likesInfo.likes + 1 : likesInfo.likes - 1,
      isLike: !likesInfo.isLike,
    });
    if (isVal) {
      data.userlikes?.push(user!.uid);
    } else {
      data.userlikes?.splice(data.userlikes.indexOf(user!.uid), 1);
    }

    await updateLikesOnPost(
      data.id!,
      data.userlikes!,
      isVal ? likesInfo.likes + 1 : likesInfo.likes - 1
    );
  };
  return (
    <Card className="mb-6">
      <CardHeader className="flex flex-col p-3">
        <CardTitle className="text-sm text-center flex justify-between items-center">
          <div className="flex items-center">
            <span className="mr-2">
              <img
                src={data.photoURL}
                className="w-10 h-10 rounded-full border-2 border-slate-800 object-cover"
              />
            </span>
            <span>{data.username}</span>
          </div>
          {(showDeleteButton && isOwner && onDelete) && (
            <Trash2
              className="w-5 h-5 text-red-500 cursor-pointer hover:text-red-700"
              onClick={() => {
                if (window.confirm("Are you sure you want to delete this post?")) {
                  onDelete(data.id!);
                }
              }}
            />
          )}
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        {data.photos && data.photos.length > 0 && data.photos[0] ? (
          (() => {
            const baseUrl = data.photos[0].cdnUrl || (data.photos[0].uuid ? `https://ucarecdn.com/${data.photos[0].uuid}/` : "");
            if (!baseUrl) {
              return (
                <div className="w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500">
                  No image
                </div>
              );
            }
            const src = `${baseUrl}-/format/auto/-/quality/smart/-/scale_crop/600x600/center/`;
            return (
              <img
                src={src}
                alt="post image"
                className="object-cover w-full h-auto"
                onError={(e) => {
                  const target = e.currentTarget as HTMLImageElement;
                  target.onerror = null;
                  target.src = baseUrl; // fallback to raw URL if transform fails
                }}
              />
            );
          })()
        ) : (
          <div className="w-full h-96 bg-gray-200 flex items-center justify-center text-gray-500">
            No image
          </div>
        )}
      </CardContent>
      <CardFooter className="flex flex-col p-3">
        <div className="flex justify-between w-full mb-3">
          <HeartIcon
            className={cn(
              "mr-3",
              "cursor-pointer",
              likesInfo.isLike ? "fill-red-500" : "fill-none"
            )}
            onClick={() => updateLike(!likesInfo.isLike)}
          />
          <MessageCircle className="mr-3" />
        </div>
        <div className="w-full text-sm">{likesInfo.likes} likes</div>
        <div className="w-full text-sm">
          <span>{data.username}</span>: {data.caption}
        </div>
      </CardFooter>
    </Card>
  );
};

export default PostCard;
