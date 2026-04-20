import { useState } from "react";
import { Link } from "react-router";
import {
  Upload,
  Video,
  FileText,
  Tag,
  Image,
  ArrowLeft,
  Plus,
  X,
  CheckCircle,
  Eye,
  Users,
  BookOpen,
  TrendingUp,
  BarChart3,
  Settings,
  Edit3,
} from "lucide-react";

const MOCK_MY_CONTENT = [
  {
    id: "mc1",
    title: "Mastering Safari Photography: Golden Hour",
    type: "video",
    status: "published",
    views: 4520,
    likes: 312,
    date: "Apr 10, 2026",
  },
  {
    id: "mc2",
    title: "Tracking the Big Five: Reading Animal Signs",
    type: "video",
    status: "published",
    views: 8430,
    likes: 721,
    date: "Apr 3, 2026",
  },
  {
    id: "mc3",
    title: "Camera Settings for Fast-Moving Wildlife",
    type: "video",
    status: "draft",
    views: 0,
    likes: 0,
    date: "Apr 15, 2026",
  },
];

const CATEGORIES = [
  "Wildlife Photography",
  "Bird Watching",
  "Conservation",
  "Tracking & Bushcraft",
  "Safari Planning",
  "Cultural Heritage",
];

export function GuideCreate() {
  const [activeView, setActiveView] = useState<"dashboard" | "upload">("dashboard");
  const [uploadType, setUploadType] = useState<"video" | "text">("video");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [isFree, setIsFree] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const handleUpload = () => {
    setIsUploading(true);
    setTimeout(() => {
      setIsUploading(false);
      setUploadSuccess(true);
      setTimeout(() => setUploadSuccess(false), 3000);
    }, 2000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Header */}
      <div className="border-b border-border bg-white sticky top-16 z-40">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link to="/guides" className="p-2 rounded-xl hover:bg-muted transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <h1 className="text-xl font-bold">Guide Dashboard</h1>
            </div>
            <button
              onClick={() => {
                setActiveView(activeView === "dashboard" ? "upload" : "dashboard");
                setUploadSuccess(false);
              }}
              className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl font-bold hover:bg-accent transition-all"
            >
              {activeView === "dashboard" ? (
                <>
                  <Plus className="w-4 h-4" />
                  New Lesson
                </>
              ) : (
                <>
                  <BarChart3 className="w-4 h-4" />
                  Dashboard
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeView === "dashboard" ? (
          <>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              {[
                { icon: Eye, label: "Total Views", value: "12,950", change: "+12%" },
                { icon: Users, label: "Followers", value: "2,340", change: "+5%" },
                { icon: BookOpen, label: "Lessons", value: "3", change: "" },
                { icon: TrendingUp, label: "Engagement", value: "8.2%", change: "+2.1%" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl p-5 border-2 border-border hover:border-primary/20 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <stat.icon className="w-5 h-5 text-primary" />
                    {stat.change && (
                      <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                        {stat.change}
                      </span>
                    )}
                  </div>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* My Content */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">My Content</h2>
              <div className="space-y-3">
                {MOCK_MY_CONTENT.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 bg-white rounded-xl border-2 border-border hover:border-primary/20 transition-all"
                  >
                    <div className="flex items-center gap-3 flex-1 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                          item.type === "video"
                            ? "bg-primary/10 text-primary"
                            : "bg-blue-50 text-blue-500"
                        }`}
                      >
                        {item.type === "video" ? (
                          <Video className="w-5 h-5" />
                        ) : (
                          <FileText className="w-5 h-5" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-sm truncate">{item.title}</h3>
                        <span className="text-xs text-muted-foreground">{item.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                          item.status === "published"
                            ? "bg-green-50 text-green-600"
                            : "bg-yellow-50 text-yellow-600"
                        }`}
                      >
                        {item.status}
                      </span>
                      <span className="text-muted-foreground flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5" />
                        {item.views.toLocaleString()}
                      </span>
                      <button className="p-1.5 rounded-lg hover:bg-muted transition-colors">
                        <Edit3 className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Edit Profile */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border-2 border-primary/10">
              <div className="flex items-center gap-3 mb-3">
                <Settings className="w-5 h-5 text-primary" />
                <h3 className="font-bold">Edit Your Profile</h3>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Update your bio, skills, portfolio, and profile photo to attract more followers.
              </p>
              <button className="px-5 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-accent transition-all">
                Edit Profile
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Upload Form */}
            {uploadSuccess ? (
              <div className="text-center py-16">
                <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold mb-2">Lesson Uploaded!</h2>
                <p className="text-muted-foreground mb-6">
                  Your content is now live and visible to learners.
                </p>
                <button
                  onClick={() => {
                    setUploadSuccess(false);
                    setTitle("");
                    setDescription("");
                    setSelectedTags([]);
                  }}
                  className="px-6 py-3 bg-primary text-white rounded-xl font-bold hover:bg-accent transition-all"
                >
                  Upload Another
                </button>
              </div>
            ) : (
              <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold mb-6">Create New Lesson</h2>

                {/* Content Type */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2">Content Type</label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setUploadType("video")}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all ${
                        uploadType === "video"
                          ? "bg-primary text-white shadow-lg"
                          : "bg-muted text-muted-foreground hover:bg-primary/10"
                      }`}
                    >
                      <Video className="w-4 h-4" />
                      Video Lesson
                    </button>
                    <button
                      onClick={() => setUploadType("text")}
                      className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all ${
                        uploadType === "text"
                          ? "bg-primary text-white shadow-lg"
                          : "bg-muted text-muted-foreground hover:bg-primary/10"
                      }`}
                    >
                      <FileText className="w-4 h-4" />
                      Text Lesson
                    </button>
                  </div>
                </div>

                {/* Title */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2">Title</label>
                  <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Mastering Safari Photography"
                    className="w-full px-4 py-3 rounded-xl bg-muted border-2 border-transparent focus:border-primary focus:outline-none"
                  />
                </div>

                {/* Description */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe what learners will gain from this lesson..."
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl bg-muted border-2 border-transparent focus:border-primary focus:outline-none resize-none"
                  />
                </div>

                {/* Upload Area */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2">
                    {uploadType === "video" ? "Upload Video" : "Thumbnail Image"}
                  </label>
                  <div className="border-2 border-dashed border-border rounded-2xl p-8 text-center hover:border-primary/30 transition-colors cursor-pointer">
                    <Upload className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm text-muted-foreground mb-1">
                      Drag and drop or click to upload
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {uploadType === "video" ? "MP4, MOV up to 500MB" : "PNG, JPG up to 10MB"}
                    </p>
                  </div>
                </div>

                {/* Tags */}
                <div className="mb-6">
                  <label className="block text-sm font-bold mb-2">Tags</label>
                  <div className="flex flex-wrap gap-2">
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat}
                        onClick={() => toggleTag(cat)}
                        className={`px-3 py-1.5 rounded-full text-sm transition-all ${
                          selectedTags.includes(cat)
                            ? "bg-primary text-white"
                            : "bg-muted text-muted-foreground hover:bg-primary/10"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pricing */}
                <div className="mb-8">
                  <label className="block text-sm font-bold mb-2">Pricing</label>
                  <div className="flex gap-3">
                    <button
                      onClick={() => setIsFree(true)}
                      className={`px-5 py-3 rounded-xl transition-all ${
                        isFree
                          ? "bg-green-500 text-white shadow-lg"
                          : "bg-muted text-muted-foreground hover:bg-green-50"
                      }`}
                    >
                      Free
                    </button>
                    <button
                      onClick={() => setIsFree(false)}
                      className={`px-5 py-3 rounded-xl transition-all ${
                        !isFree
                          ? "bg-primary text-white shadow-lg"
                          : "bg-muted text-muted-foreground hover:bg-primary/10"
                      }`}
                    >
                      Premium (coming soon)
                    </button>
                  </div>
                </div>

                {/* Submit */}
                <button
                  onClick={handleUpload}
                  disabled={!title || isUploading}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:bg-accent transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Uploading...
                    </>
                  ) : (
                    <>
                      <Upload className="w-5 h-5" />
                      Publish Lesson
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
