import { useState } from "react";
import { useParams, Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Star,
  Heart,
  Users,
  Play,
  BookOpen,
  BadgeCheck,
  MapPin,
  Calendar,
  Share2,
  MessageCircle,
  Eye,
  ArrowLeft,
  Award,
  Globe,
  ThumbsUp,
  Send,
} from "lucide-react";

const GUIDES_DATA: Record<string, any> = {
  g1: {
    id: "g1",
    name: "James Mwangi",
    avatar: "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFuJTIwcG9ydHJhaXQlMjBzbWlsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzYzNDQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    coverImage: "https://images.unsplash.com/photo-1588442025058-dffe84001858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwY2xvc2UlMjB1cCUyMHBvcnRyYWl0JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzc2MzQ0OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "15+ years of Big Five tracking experience across East Africa. National Geographic contributor and certified wildlife photography instructor. I've dedicated my life to understanding Africa's incredible wildlife and sharing that knowledge with adventurers from around the world.",
    tags: ["Wildlife Photography", "Tracking & Bushcraft", "Safari Planning"],
    location: "Serengeti, Tanzania",
    followers: 2340,
    rating: 4.9,
    reviewCount: 187,
    verified: true,
    joinedDate: "March 2022",
    experience: [
      { title: "Senior Wildlife Guide", org: "Serengeti National Park", years: "2010 - Present" },
      { title: "Photography Instructor", org: "African Wildlife Academy", years: "2015 - Present" },
      { title: "Contributing Photographer", org: "National Geographic", years: "2018 - Present" },
    ],
    content: [
      {
        id: "c1",
        title: "Mastering Safari Photography: Golden Hour Techniques",
        type: "video",
        thumbnail: "https://images.unsplash.com/photo-1719234522378-c886e99351aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBndWlkZSUyMHRlYWNoaW5nJTIwd2lsZGxpZmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzYzNDQ5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
        duration: "12:34",
        views: 4520,
        likes: 312,
        free: true,
      },
      {
        id: "c4",
        title: "Tracking the Big Five: Reading Animal Signs",
        type: "video",
        thumbnail: "https://images.unsplash.com/photo-1759128312246-0a18fae0d46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVwaGFudCUyMGhlcmQlMjBhZnJpY2FuJTIwc2F2YW5uYSUyMGdvbGRlbnxlbnwxfHx8fDE3NzYzNDQ5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
        duration: "22:10",
        views: 8430,
        likes: 721,
        free: true,
      },
      {
        id: "c7",
        title: "Camera Settings for Fast-Moving Wildlife",
        type: "video",
        thumbnail: "https://images.unsplash.com/photo-1765555825318-33cb79a72a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW9wYXJkJTIwdHJlZSUyMHJlc3RpbmclMjBzYWZhcml8ZW58MXx8fHwxNzc2MzQ0OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        duration: "16:45",
        views: 3210,
        likes: 189,
        free: false,
      },
    ],
    reviews: [
      { user: "Emily R.", rating: 5, text: "James is an incredible teacher. His photography tips completely transformed my safari experience!", date: "2 weeks ago" },
      { user: "Mark S.", rating: 5, text: "The tracking lessons are so detailed and practical. Learned more in one video than a whole course elsewhere.", date: "1 month ago" },
      { user: "Priya K.", rating: 4, text: "Great content, very knowledgeable guide. Would love more advanced wildlife editing tutorials.", date: "2 months ago" },
    ],
    advicePrice: 45,
  },
  g2: {
    id: "g2",
    name: "Amara Osei",
    avatar: "https://images.unsplash.com/photo-1728296944219-7f728a7305e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBvdXRkb29yJTIwZWR1Y2F0b3IlMjBuYXR1cmV8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    coverImage: "https://images.unsplash.com/photo-1708015694119-850b776dee58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBiaXJkd2F0Y2hpbmclMjBndWlkZSUyMGJpbm9jdWxhcnN8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "Ornithologist and bird watching specialist with a PhD in Avian Ecology. Author of 'Wings of the Savanna' and dedicated to educating the next generation of birders and conservationists.",
    tags: ["Bird Watching", "Conservation"],
    location: "Maasai Mara, Kenya",
    followers: 1890,
    rating: 4.8,
    reviewCount: 134,
    verified: true,
    joinedDate: "June 2022",
    experience: [
      { title: "Lead Ornithologist", org: "Kenya Wildlife Service", years: "2012 - Present" },
      { title: "Author", org: "'Wings of the Savanna'", years: "2020" },
    ],
    content: [
      {
        id: "c2",
        title: "Identifying East African Raptors",
        type: "text",
        thumbnail: "https://images.unsplash.com/photo-1708015694119-850b776dee58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBiaXJkd2F0Y2hpbmclMjBndWlkZSUyMGJpbm9jdWxhcnN8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
        views: 2180,
        likes: 189,
        free: true,
      },
      {
        id: "c6",
        title: "Night Safari: Nocturnal Predators",
        type: "video",
        thumbnail: "https://images.unsplash.com/photo-1765555825318-33cb79a72a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW9wYXJkJTIwdHJlZSUyMHJlc3RpbmclMjBzYWZhcml8ZW58MXx8fHwxNzc2MzQ0OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
        duration: "15:45",
        views: 3210,
        likes: 267,
        free: false,
      },
    ],
    reviews: [
      { user: "Tom L.", rating: 5, text: "Amara's birding content is world-class. Her raptor identification guide is now my go-to reference.", date: "1 week ago" },
    ],
    advicePrice: 55,
  },
};

// Fallback for unrecognized IDs
const DEFAULT_GUIDE = GUIDES_DATA["g1"];

export function GuideProfile() {
  const { id } = useParams();
  const guide = GUIDES_DATA[id || ""] || DEFAULT_GUIDE;
  const [isFollowing, setIsFollowing] = useState(false);
  const [activeTab, setActiveTab] = useState<"content" | "portfolio" | "reviews">("content");
  const [likedContent, setLikedContent] = useState<Set<string>>(new Set());
  const [commentText, setCommentText] = useState("");

  const toggleLike = (cid: string) => {
    setLikedContent((prev) => {
      const next = new Set(prev);
      if (next.has(cid)) next.delete(cid);
      else next.add(cid);
      return next;
    });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Cover Image */}
      <div className="relative h-64 md:h-80">
        <ImageWithFallback
          src={guide.coverImage}
          alt={guide.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
        <Link
          to="/guides"
          className="absolute top-4 left-4 z-10 bg-white/20 backdrop-blur-sm p-2 rounded-full hover:bg-white/40 transition-colors"
        >
          <ArrowLeft className="w-5 h-5 text-white" />
        </Link>
      </div>

      {/* Profile Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 relative z-10">
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <img
            src={guide.avatar}
            alt={guide.name}
            className="w-28 h-28 rounded-2xl object-cover border-4 border-white shadow-xl"
          />
          <div className="flex-1">
            <div className="flex flex-col md:flex-row md:items-center gap-3 mb-2">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl md:text-3xl font-bold">{guide.name}</h1>
                {guide.verified && (
                  <BadgeCheck className="w-6 h-6 text-primary fill-primary/20" />
                )}
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsFollowing(!isFollowing)}
                  className={`px-5 py-2 rounded-xl text-sm font-bold transition-all ${
                    isFollowing
                      ? "bg-muted text-foreground hover:bg-red-50 hover:text-red-500"
                      : "bg-primary text-white hover:bg-accent"
                  }`}
                >
                  {isFollowing ? "Following" : "Follow"}
                </button>
                <button className="p-2 rounded-xl bg-muted hover:bg-primary/10 transition-colors">
                  <Share2 className="w-4 h-4" />
                </button>
                <button className="p-2 rounded-xl bg-muted hover:bg-primary/10 transition-colors">
                  <MessageCircle className="w-4 h-4" />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
              <span className="flex items-center gap-1">
                <MapPin className="w-4 h-4" />
                {guide.location}
              </span>
              <span className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Joined {guide.joinedDate}
              </span>
              <span className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                {guide.rating} ({guide.reviewCount} reviews)
              </span>
            </div>
            <p className="text-muted-foreground mb-4 max-w-2xl">{guide.bio}</p>
            <div className="flex flex-wrap gap-2 mb-4">
              {guide.tags.map((tag: string) => (
                <span key={tag} className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full">
                  {tag}
                </span>
              ))}
            </div>
            {/* Stats row */}
            <div className="flex gap-6">
              <div className="text-center">
                <div className="text-xl font-bold text-primary">{guide.followers.toLocaleString()}</div>
                <div className="text-xs text-muted-foreground">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-primary">{guide.content.length}</div>
                <div className="text-xs text-muted-foreground">Lessons</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-primary">{guide.rating}</div>
                <div className="text-xs text-muted-foreground">Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Main Content */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="flex gap-2 mb-8 border-b border-border pb-1">
              {(["content", "portfolio", "reviews"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-t-lg transition-all capitalize ${
                    activeTab === tab
                      ? "bg-primary/10 text-primary border-b-2 border-primary font-bold"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {tab === "content" ? `Lessons (${guide.content.length})` : tab === "reviews" ? `Reviews (${guide.reviews.length})` : "Portfolio"}
                </button>
              ))}
            </div>

            {activeTab === "content" && (
              <div className="space-y-4">
                {guide.content.map((item: any) => (
                  <div
                    key={item.id}
                    className="flex flex-col sm:flex-row gap-4 bg-white rounded-2xl border-2 border-border hover:border-primary/20 p-4 transition-all group"
                  >
                    <div className="relative w-full sm:w-48 h-32 rounded-xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.thumbnail}
                        alt={item.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {item.type === "video" && (
                        <>
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <div className="w-10 h-10 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                              <Play className="w-5 h-5 text-white fill-white" />
                            </div>
                          </div>
                          <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-0.5 rounded text-xs">
                            {item.duration}
                          </div>
                        </>
                      )}
                      {!item.free && (
                        <div className="absolute top-2 left-2 bg-primary text-white px-2 py-0.5 rounded text-xs font-bold">
                          Premium
                        </div>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs bg-muted px-2 py-0.5 rounded-full">
                          {item.type === "video" ? "Video" : "Article"}
                        </span>
                        {item.free && (
                          <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Free</span>
                        )}
                      </div>
                      <h3 className="font-bold mb-2 group-hover:text-primary transition-colors">{item.title}</h3>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3.5 h-3.5" />
                          {item.views.toLocaleString()} views
                        </span>
                        <button
                          onClick={() => toggleLike(item.id)}
                          className="flex items-center gap-1 hover:text-red-500 transition-colors"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${likedContent.has(item.id) ? "fill-red-500 text-red-500" : ""}`}
                          />
                          {item.likes + (likedContent.has(item.id) ? 1 : 0)}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === "portfolio" && (
              <div className="space-y-6">
                <div>
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <Award className="w-5 h-5 text-primary" />
                    Experience
                  </h3>
                  <div className="space-y-4">
                    {guide.experience.map((exp: any, i: number) => (
                      <div key={i} className="flex gap-4 p-4 bg-muted/50 rounded-xl">
                        <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Globe className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="font-bold">{exp.title}</h4>
                          <p className="text-sm text-muted-foreground">{exp.org}</p>
                          <p className="text-xs text-muted-foreground">{exp.years}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold mb-4 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-primary" />
                    Skills & Expertise
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {guide.tags.map((tag: string) => (
                      <span
                        key={tag}
                        className="px-4 py-2 bg-primary/10 text-primary rounded-xl text-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="space-y-4">
                {guide.reviews.map((review: any, i: number) => (
                  <div key={i} className="p-5 bg-muted/50 rounded-2xl">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-sm">
                          {review.user[0]}
                        </div>
                        <span className="font-bold text-sm">{review.user}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">{review.date}</span>
                    </div>
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: review.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      ))}
                    </div>
                    <p className="text-sm text-muted-foreground">{review.text}</p>
                  </div>
                ))}

                {/* Comment Box */}
                <div className="p-5 bg-white border-2 border-border rounded-2xl">
                  <h4 className="font-bold mb-3">Leave a Review</h4>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Share your experience..."
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      className="flex-1 px-4 py-2 rounded-xl bg-muted border-2 border-transparent focus:border-primary focus:outline-none text-sm"
                    />
                    <button className="p-2 bg-primary text-white rounded-xl hover:bg-accent transition-colors">
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:w-80 space-y-6">
            <div className="sticky top-20 space-y-6">
              {/* Ask Advice Card */}
              <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl p-6 border-2 border-primary/10">
                <h3 className="font-bold mb-2 flex items-center gap-2">
                  <MessageCircle className="w-5 h-5 text-primary" />
                  Ask for Advice
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  Get personalized guidance from {guide.name.split(" ")[0]} for your next safari.
                </p>
                <div className="text-3xl font-bold text-primary mb-4">
                  ${guide.advicePrice}
                  <span className="text-sm text-muted-foreground font-normal">/session</span>
                </div>
                <button className="w-full py-3 bg-primary text-white rounded-xl font-bold hover:bg-accent transition-all hover:scale-[1.02]">
                  Book a Session
                </button>
              </div>

              {/* Quick Stats */}
              <div className="bg-white rounded-2xl p-6 border-2 border-border">
                <h4 className="font-bold mb-4">Guide Stats</h4>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <Eye className="w-4 h-4" /> Total Views
                    </span>
                    <span className="font-bold">
                      {guide.content
                        .reduce((s: number, c: any) => s + c.views, 0)
                        .toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <Users className="w-4 h-4" /> Followers
                    </span>
                    <span className="font-bold">{guide.followers.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <ThumbsUp className="w-4 h-4" /> Total Likes
                    </span>
                    <span className="font-bold">
                      {guide.content
                        .reduce((s: number, c: any) => s + c.likes, 0)
                        .toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground flex items-center gap-2">
                      <BookOpen className="w-4 h-4" /> Lessons
                    </span>
                    <span className="font-bold">{guide.content.length}</span>
                  </div>
                </div>
              </div>

              {/* Related Guides */}
              <div className="bg-white rounded-2xl p-6 border-2 border-border">
                <h4 className="font-bold mb-4">Similar Guides</h4>
                <div className="space-y-3">
                  {Object.values(GUIDES_DATA)
                    .filter((g: any) => g.id !== guide.id)
                    .slice(0, 2)
                    .map((g: any) => (
                      <Link
                        key={g.id}
                        to={`/guides/${g.id}`}
                        className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted transition-colors"
                      >
                        <img
                          src={g.avatar}
                          alt={g.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1">
                            <span className="font-bold text-sm truncate">{g.name}</span>
                            {g.verified && <BadgeCheck className="w-3.5 h-3.5 text-primary flex-shrink-0" />}
                          </div>
                          <span className="text-xs text-muted-foreground">{g.followers} followers</span>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
