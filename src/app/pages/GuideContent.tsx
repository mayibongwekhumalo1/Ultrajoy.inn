import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "../components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Upload,
  Image as ImageIcon,
  Video,
  Eye,
  Heart,
  MessageSquare,
  Edit,
  Trash2,
  Plus,
} from "lucide-react";

const mockMedia = [
  {
    id: 1,
    type: "image",
    url: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=800&h=600&fit=crop",
    title: "Stunning sunrise at Serengeti",
    description: "Early morning game drive capturing the golden hour",
    views: 1240,
    likes: 89,
    comments: 12,
    date: "April 15, 2026",
  },
  {
    id: 2,
    type: "image",
    url: "https://images.unsplash.com/photo-1534188753412-5df5c3e8d98a?w=800&h=600&fit=crop",
    title: "Lion pride resting",
    description: "Beautiful lion family under acacia tree",
    views: 982,
    likes: 76,
    comments: 8,
    date: "April 14, 2026",
  },
  {
    id: 3,
    type: "image",
    url: "https://images.unsplash.com/photo-1549366021-9f761d450615?w=800&h=600&fit=crop",
    title: "Elephant herd crossing",
    description: "Majestic elephants during migration season",
    views: 1567,
    likes: 124,
    comments: 18,
    date: "April 12, 2026",
  },
  {
    id: 4,
    type: "image",
    url: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?w=800&h=600&fit=crop",
    title: "Cheetah hunting sequence",
    description: "Captured this incredible moment during afternoon drive",
    views: 2103,
    likes: 156,
    comments: 23,
    date: "April 10, 2026",
  },
  {
    id: 5,
    type: "video",
    url: "https://images.unsplash.com/photo-1535336825962-d9cb155bc26d?w=800&h=600&fit=crop",
    title: "Wildebeest migration",
    description: "Epic footage of the great migration",
    views: 3421,
    likes: 234,
    comments: 34,
    date: "April 8, 2026",
  },
  {
    id: 6,
    type: "image",
    url: "https://images.unsplash.com/photo-1547970810-dc1eac37d174?w=800&h=600&fit=crop",
    title: "Giraffe at sunset",
    description: "Perfect silhouette against the African sky",
    views: 876,
    likes: 67,
    comments: 9,
    date: "April 6, 2026",
  },
];

export function GuideContent() {
  const [showUploadDialog, setShowUploadDialog] = useState(false);
  const [showEditDialog, setShowEditDialog] = useState(false);
  const [selectedMedia, setSelectedMedia] = useState<typeof mockMedia[0] | null>(null);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadDescription, setUploadDescription] = useState("");
  const [filter, setFilter] = useState("all");

  const handleUpload = () => {
    console.log("Upload media:", { uploadTitle, uploadDescription });
    setShowUploadDialog(false);
    setUploadTitle("");
    setUploadDescription("");
  };

  const handleEdit = () => {
    console.log("Edit media:", selectedMedia?.id);
    setShowEditDialog(false);
    setSelectedMedia(null);
  };

  const handleDelete = (id: number) => {
    console.log("Delete media:", id);
  };

  const filteredMedia = filter === "all"
    ? mockMedia
    : mockMedia.filter((m) => m.type === filter);

  const totalViews = mockMedia.reduce((acc, m) => acc + m.views, 0);
  const totalLikes = mockMedia.reduce((acc, m) => acc + m.likes, 0);
  const totalComments = mockMedia.reduce((acc, m) => acc + m.comments, 0);

  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-2">Content Portfolio</h1>
          <p className="text-gray-600">Manage your photos and videos</p>
        </div>
        <Button
          onClick={() => setShowUploadDialog(true)}
          className="bg-[#E67E22] hover:bg-[#D35400]"
        >
          <Plus className="w-4 h-4 mr-2" />
          Upload
        </Button>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-1">
              <ImageIcon className="w-5 h-5 text-[#E67E22]" />
              <div className="text-2xl font-bold">{mockMedia.length}</div>
            </div>
            <p className="text-sm text-gray-600">Total Items</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-1">
              <Eye className="w-5 h-5 text-blue-500" />
              <div className="text-2xl font-bold">{totalViews.toLocaleString()}</div>
            </div>
            <p className="text-sm text-gray-600">Total Views</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-1">
              <Heart className="w-5 h-5 text-red-500" />
              <div className="text-2xl font-bold">{totalLikes}</div>
            </div>
            <p className="text-sm text-gray-600">Total Likes</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-2 mb-1">
              <MessageSquare className="w-5 h-5 text-green-500" />
              <div className="text-2xl font-bold">{totalComments}</div>
            </div>
            <p className="text-sm text-gray-600">Total Comments</p>
          </CardContent>
        </Card>
      </div>

      {/* Media Library */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Media Library</CardTitle>
              <CardDescription>Your uploaded photos and videos</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Tabs value={filter} onValueChange={setFilter}>
            <TabsList className="mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="image">
                <ImageIcon className="w-4 h-4 mr-2" />
                Photos
              </TabsTrigger>
              <TabsTrigger value="video">
                <Video className="w-4 h-4 mr-2" />
                Videos
              </TabsTrigger>
            </TabsList>

            <TabsContent value={filter}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMedia.map((media) => (
                  <Card key={media.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative aspect-video bg-gray-100">
                      <img
                        src={media.url}
                        alt={media.title}
                        className="w-full h-full object-cover"
                      />
                      <Badge className="absolute top-2 right-2 bg-black/50 text-white hover:bg-black/50">
                        {media.type === "video" ? (
                          <Video className="w-3 h-3 mr-1" />
                        ) : (
                          <ImageIcon className="w-3 h-3 mr-1" />
                        )}
                        {media.type}
                      </Badge>
                    </div>
                    <CardContent className="pt-4">
                      <h3 className="font-semibold mb-2 line-clamp-1">{media.title}</h3>
                      <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                        {media.description}
                      </p>

                      <div className="flex items-center gap-4 mb-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {media.views}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {media.likes}
                        </span>
                        <span className="flex items-center gap-1">
                          <MessageSquare className="w-4 h-4" />
                          {media.comments}
                        </span>
                      </div>

                      <p className="text-xs text-gray-500 mb-3">{media.date}</p>

                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          className="flex-1"
                          onClick={() => {
                            setSelectedMedia(media);
                            setShowEditDialog(true);
                          }}
                        >
                          <Edit className="w-3 h-3 mr-1" />
                          Edit
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          className="text-red-600 border-red-600 hover:bg-red-50"
                          onClick={() => handleDelete(media.id)}
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Upload Dialog */}
      <Dialog open={showUploadDialog} onOpenChange={setShowUploadDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Upload New Content</DialogTitle>
            <DialogDescription>
              Add photos or videos to your portfolio
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#E67E22] transition-colors cursor-pointer">
              <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
              <p className="text-sm font-medium mb-1">Click to upload or drag and drop</p>
              <p className="text-xs text-gray-500">PNG, JPG, MP4 up to 50MB</p>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Title</label>
              <Input
                placeholder="Give your content a descriptive title"
                value={uploadTitle}
                onChange={(e) => setUploadTitle(e.target.value)}
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">Description</label>
              <Textarea
                placeholder="Describe what makes this content special..."
                value={uploadDescription}
                onChange={(e) => setUploadDescription(e.target.value)}
                rows={3}
              />
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowUploadDialog(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleUpload}
              className="bg-[#E67E22] hover:bg-[#D35400]"
              disabled={!uploadTitle.trim()}
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Content
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Dialog */}
      <Dialog open={showEditDialog} onOpenChange={setShowEditDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Content</DialogTitle>
            <DialogDescription>Update your content details</DialogDescription>
          </DialogHeader>

          {selectedMedia && (
            <div className="space-y-4">
              <div className="aspect-video bg-gray-100 rounded-lg overflow-hidden">
                <img
                  src={selectedMedia.url}
                  alt={selectedMedia.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Title</label>
                <Input defaultValue={selectedMedia.title} />
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Description</label>
                <Textarea defaultValue={selectedMedia.description} rows={3} />
              </div>

              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-lg">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Eye className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">{selectedMedia.views}</span>
                  </div>
                  <p className="text-xs text-gray-600">Views</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Heart className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">{selectedMedia.likes}</span>
                  </div>
                  <p className="text-xs text-gray-600">Likes</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <MessageSquare className="w-4 h-4 text-gray-500" />
                    <span className="font-semibold">{selectedMedia.comments}</span>
                  </div>
                  <p className="text-xs text-gray-600">Comments</p>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowEditDialog(false)}>
              Cancel
            </Button>
            <Button onClick={handleEdit} className="bg-[#E67E22] hover:bg-[#D35400]">
              Save Changes
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
