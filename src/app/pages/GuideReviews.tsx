import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Textarea } from "../components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Star, MessageSquare, ThumbsUp, Heart, Camera } from "lucide-react";

const mockReviews = [
  {
    id: 1,
    rating: 5,
    comment: "Incredible experience! John was knowledgeable and professional. We saw all the Big Five and learned so much about the ecosystem. Highly recommend!",
    traveler: "David Martinez",
    date: "April 15, 2026",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    service: "Big Five Safari Experience",
    replied: false,
  },
  {
    id: 2,
    rating: 5,
    comment: "Best safari guide ever! John's passion for wildlife is contagious. He knew exactly where to find the animals and took the time to explain their behaviors.",
    traveler: "Lisa Anderson",
    date: "April 12, 2026",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    service: "3-Day Serengeti Safari",
    replied: true,
    reply: "Thank you so much, Lisa! It was a pleasure guiding you and your family. I'm thrilled you had such a wonderful experience!",
  },
  {
    id: 3,
    rating: 4,
    comment: "Great tour overall. John is very professional and knowledgeable. The only minor issue was we started a bit late, but otherwise fantastic!",
    traveler: "Robert Wilson",
    date: "April 8, 2026",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop",
    service: "Sunset Game Drive",
    replied: false,
  },
  {
    id: 4,
    rating: 5,
    comment: "Amazing photographer and guide! John helped me capture stunning wildlife shots and taught me so much about safari photography.",
    traveler: "Jennifer Lee",
    date: "April 5, 2026",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop",
    service: "Wildlife Photography Tour",
    replied: true,
    reply: "Thanks Jennifer! Your photos turned out amazing. Keep sharing your work!",
  },
];

const mockContentComments = [
  {
    id: 1,
    type: "photo",
    content: "Stunning sunrise shot at Serengeti",
    thumbnail: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=400&h=300&fit=crop",
    comment: "This is absolutely breathtaking! 😍",
    user: "Sarah Johnson",
    userAvatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    date: "1 hour ago",
    likes: 24,
  },
  {
    id: 2,
    type: "photo",
    content: "Lion pride resting under acacia tree",
    thumbnail: "https://images.unsplash.com/photo-1534188753412-5df5c3e8d98a?w=400&h=300&fit=crop",
    comment: "I'd love to book a tour to see this! When's the best season?",
    user: "Michael Chen",
    userAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    date: "2 hours ago",
    likes: 18,
  },
  {
    id: 3,
    type: "experience",
    content: "Morning game drive highlights",
    thumbnail: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=400&h=300&fit=crop",
    comment: "Amazing experience! The elephants were so close!",
    user: "Emma Williams",
    userAvatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    date: "5 hours ago",
    likes: 31,
  },
  {
    id: 4,
    type: "photo",
    content: "Cheetah hunting sequence",
    thumbnail: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=400&h=300&fit=crop",
    comment: "Incredible action shot! What camera did you use?",
    user: "David Martinez",
    userAvatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    date: "Yesterday",
    likes: 42,
  },
];

export function GuideReviews() {
  const [selectedReview, setSelectedReview] = useState<typeof mockReviews[0] | null>(null);
  const [replyText, setReplyText] = useState("");
  const [selectedComment, setSelectedComment] = useState<typeof mockContentComments[0] | null>(null);
  const [commentReplyText, setCommentReplyText] = useState("");

  const handleReplyToReview = () => {
    if (replyText.trim()) {
      console.log("Reply to review:", selectedReview?.id, replyText);
      setSelectedReview(null);
      setReplyText("");
    }
  };

  const handleReplyToComment = () => {
    if (commentReplyText.trim()) {
      console.log("Reply to comment:", selectedComment?.id, commentReplyText);
      setSelectedComment(null);
      setCommentReplyText("");
    }
  };

  const averageRating = (
    mockReviews.reduce((acc, review) => acc + review.rating, 0) / mockReviews.length
  ).toFixed(1);

  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Reviews & Comments</h1>
        <p className="text-gray-600">Engage with your travelers and grow your reputation</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2">
              <Star className="w-6 h-6 fill-yellow-400 text-yellow-400" />
              <div className="text-2xl font-bold">{averageRating}</div>
            </div>
            <p className="text-sm text-gray-600 mt-1">Average Rating</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-[#E67E22]">{mockReviews.length}</div>
            <p className="text-sm text-gray-600 mt-1">Total Reviews</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">
              {mockReviews.filter((r) => !r.replied).length}
            </div>
            <p className="text-sm text-gray-600 mt-1">Pending Replies</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-purple-600">
              {mockContentComments.length}
            </div>
            <p className="text-sm text-gray-600 mt-1">Content Comments</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabs for Reviews and Content Comments */}
      <Card>
        <CardHeader>
          <CardTitle>Reviews & Engagement</CardTitle>
          <CardDescription>Manage reviews and content interactions</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="reviews">
            <TabsList className="w-full justify-start mb-6">
              <TabsTrigger value="reviews">
                <Star className="w-4 h-4 mr-2" />
                Tour Reviews
              </TabsTrigger>
              <TabsTrigger value="comments">
                <MessageSquare className="w-4 h-4 mr-2" />
                Content Comments
              </TabsTrigger>
            </TabsList>

            {/* Tour Reviews Tab */}
            <TabsContent value="reviews" className="space-y-4">
              {mockReviews.map((review) => (
                <Card key={review.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      <Avatar className="w-12 h-12">
                        <AvatarImage src={review.avatar} />
                        <AvatarFallback>{review.traveler.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div>
                            <p className="font-semibold">{review.traveler}</p>
                            <p className="text-sm text-gray-600">{review.service}</p>
                          </div>
                          <span className="text-sm text-gray-500">{review.date}</span>
                        </div>

                        <div className="flex items-center gap-1 mb-3">
                          {Array.from({ length: 5 }).map((_, i) => (
                            <Star
                              key={i}
                              className={`w-4 h-4 ${
                                i < review.rating
                                  ? "fill-yellow-400 text-yellow-400"
                                  : "fill-gray-200 text-gray-200"
                              }`}
                            />
                          ))}
                        </div>

                        <p className="text-gray-700 mb-4">{review.comment}</p>

                        {review.replied && review.reply && (
                          <div className="bg-gray-50 border-l-4 border-l-[#E67E22] p-4 rounded-lg mb-4">
                            <p className="text-sm font-semibold mb-1">Your Reply:</p>
                            <p className="text-sm text-gray-700">{review.reply}</p>
                          </div>
                        )}

                        {!review.replied && (
                          <Button
                            variant="outline"
                            onClick={() => setSelectedReview(review)}
                            className="text-[#E67E22] border-[#E67E22] hover:bg-[#E67E22] hover:text-white"
                          >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Reply to Review
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>

            {/* Content Comments Tab */}
            <TabsContent value="comments" className="space-y-4">
              {mockContentComments.map((item) => (
                <Card key={item.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="pt-6">
                    <div className="flex gap-4">
                      <div className="w-32 h-24 rounded-lg overflow-hidden flex-shrink-0 bg-gray-100">
                        <img
                          src={item.thumbnail}
                          alt={item.content}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex items-center gap-2">
                            <Camera className="w-4 h-4 text-gray-400" />
                            <p className="font-medium text-sm">{item.content}</p>
                          </div>
                          <div className="flex items-center gap-1 text-sm text-gray-500">
                            <Heart className="w-4 h-4" />
                            {item.likes}
                          </div>
                        </div>

                        <div className="flex items-start gap-3 bg-blue-50 p-3 rounded-lg mb-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={item.userAvatar} />
                            <AvatarFallback>{item.user.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p className="font-semibold text-sm">{item.user}</p>
                              <span className="text-xs text-gray-500">{item.date}</span>
                            </div>
                            <p className="text-sm text-gray-700 mt-1">{item.comment}</p>
                          </div>
                        </div>

                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setSelectedComment(item)}
                          className="text-[#E67E22] border-[#E67E22] hover:bg-[#E67E22] hover:text-white"
                        >
                          <MessageSquare className="w-3 h-3 mr-2" />
                          Reply
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Reply to Review Dialog */}
      <Dialog open={!!selectedReview} onOpenChange={() => setSelectedReview(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reply to Review</DialogTitle>
            <DialogDescription>
              Respond to {selectedReview?.traveler}'s review
            </DialogDescription>
          </DialogHeader>

          {selectedReview && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center gap-1 mb-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < selectedReview.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "fill-gray-200 text-gray-200"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-sm text-gray-700">{selectedReview.comment}</p>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Your Reply</label>
                <Textarea
                  placeholder="Thank the traveler and address their feedback..."
                  value={replyText}
                  onChange={(e) => setReplyText(e.target.value)}
                  rows={4}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedReview(null)}>
              Cancel
            </Button>
            <Button
              onClick={handleReplyToReview}
              className="bg-[#E67E22] hover:bg-[#D35400]"
              disabled={!replyText.trim()}
            >
              Send Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Reply to Comment Dialog */}
      <Dialog open={!!selectedComment} onOpenChange={() => setSelectedComment(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reply to Comment</DialogTitle>
            <DialogDescription>
              Respond to {selectedComment?.user}'s comment
            </DialogDescription>
          </DialogHeader>

          {selectedComment && (
            <div className="space-y-4">
              <div className="flex gap-3 bg-gray-50 p-4 rounded-lg">
                <img
                  src={selectedComment.thumbnail}
                  alt={selectedComment.content}
                  className="w-20 h-16 rounded object-cover"
                />
                <div className="flex-1">
                  <p className="text-sm font-medium mb-1">{selectedComment.content}</p>
                  <p className="text-sm text-gray-700">{selectedComment.comment}</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Your Reply</label>
                <Textarea
                  placeholder="Reply to this comment..."
                  value={commentReplyText}
                  onChange={(e) => setCommentReplyText(e.target.value)}
                  rows={3}
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedComment(null)}>
              Cancel
            </Button>
            <Button
              onClick={handleReplyToComment}
              className="bg-[#E67E22] hover:bg-[#D35400]"
              disabled={!commentReplyText.trim()}
            >
              Send Reply
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
