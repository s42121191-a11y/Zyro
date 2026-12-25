import React, { useEffect, useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Button } from "./ui/button";
import { formatDistanceToNow } from "date-fns";
import { Filter } from "lucide-react";
import { Textarea } from "./ui/textarea";
interface Comment {
  _id: string;
  videoid: string;
  userid: string;
  commentbody: string;
  usercommented: string;
  commentedon: string;
}

const comments = ({ videoId }: any) => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [newComment, setNewComment] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editingCommentId, setEditingCommentId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(true);

  const user: any = {
    id: "1",
    name: "Sam will",
    email: "john@example.com",
    image: "https://github.com/shadcn.png?height=32&width=32",
    channelname: "zero's studios",
  };

  const fetchedComments = [
    {
      _id: "1",
      videoid: videoId,
      userid: "1",
      commentbody: "Great video! Really enjoyed watching this.",
      usercommented: "John Doe",
      commentedon: new Date(Date.now() - 3600000).toISOString(),
    },
    {
      _id: "2",
      videoid: videoId,
      userid: "2",
      commentbody: "Thanks for sharing this amazing content!",
      usercommented: "Jane Smith",
      commentedon: new Date(Date.now() - 7200000).toISOString(),
    },
  ];

  useEffect(() => {
    loadcomments();
  }, [videoId]);

  const loadcomments = async () => {
    setComments(fetchedComments);
  };

  const handleSubmitComment = async () => {
    if (!user || !newComment.trim()) return;

    setIsSubmitting(true);
    try {
      const newCommentObj: Comment = {
        _id: "",
        videoid: videoId,
        userid: user.id,
        commentbody: newComment,
        usercommented: user.name || "Anonymous",
        commentedon: new Date().toISOString(),
      };

      //   if (res.data.comment) {
      //     const newCommentObj: Comment = {
      //       _id: Date.now().toString(),
      //       videoid: videoId,
      //       userid: user._id,
      //       commentbody: newComment,
      //       usercommented: user.name || "Anonymous",
      //       commentedon: new Date().toISOString(),
      //     };
      //     setComments([newCommentObj, ...comments]);
      //   }
      setComments([newCommentObj, ...comments]);
      setNewComment("");
    } catch (error) {
      console.error("Error adding comment:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = (comment: Comment) => {
    setEditingCommentId(comment._id);
    setEditText(comment.commentbody);
  };

  const handleUpdateComment = async () => {
    if (!editText.trim()) return;
    setComments((prev) =>
      prev.map((c) =>
        c._id === editingCommentId ? { ...c, commentbody: editText } : c,
      ),
    );
    setEditingCommentId(null);
    setEditText("");
  };

  const handelDelete = (id: string) => {
    setComments((prev) => prev.filter((c) => c._id !== id));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-semibold">{comments.length} Comments </h2>
      {user && (
        <div className="flex gap-4">
          <Avatar className="w-10 h-10">
            <AvatarImage src={user.image} alt={user.name} />
            <AvatarFallback>{user.name[0]}</AvatarFallback>
          </Avatar>

          <div className="flex-1 space-y-1">
            <Textarea
              placeholder="Add a comment..."
              className="min-h-20 resize-none border-0 border-b-2 rounded-none focus-visible:ring-0"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <div className="flex gap-2 justify-end">
              <Button
                variant="ghost"
                onClick={() => setNewComment("")}
                disabled={!newComment.trim()}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSubmitComment}
                disabled={!newComment.trim() || isSubmitting}
              >
                Comment
              </Button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment._id} className="flex gap-4">
            <Avatar className="w-10 h-10">
               <AvatarImage src={user.name[0]} />
              <AvatarFallback>{comment.usercommented[0]}</AvatarFallback>
            </Avatar>

            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-medium text-sm">{comment.usercommented}</span>
                <span className="text-xs text-gray-600">
                  {formatDistanceToNow(new Date(comment.commentedon))}ago
                </span>
              </div>
              {editingCommentId === comment._id ? (
                <div className="space-y-4">
                  <Textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                  />
                  <div className="flex gap-2 justify-end">
                    <Button variant='ghost' onClick={handleUpdateComment}>Save</Button>
                  </div>
                  <Button
                   variant="ghost"
                    onClick={() => {
                      setEditingCommentId(null);
                      setEditText("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <>
                  <p className="text-sm">{comment.commentbody}</p>
                  {comment.userid === user.id && (
                    <div className="flex gap-2 mt-2 text-sm text-gray-500">
                      <Button variant='outline' onClick={() => handleEdit(comment)}>Edit</Button>
                      <Button variant='outline' onClick={() => handelDelete(comment._id)}>
                        Delete
                      </Button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
export default comments;
