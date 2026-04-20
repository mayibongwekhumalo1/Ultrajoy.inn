import { useState } from "react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import {
  Search,
  Star,
  Heart,
  Users,
  Play,
  BookOpen,
  BadgeCheck,
  ArrowRight,
  Filter,
  TrendingUp,
  Sparkles,
  Eye,
} from "lucide-react";

const CATEGORIES = [
  "All",
  "Wildlife Photography",
  "Bird Watching",
  "Conservation",
  "Tracking & Bushcraft",
  "Safari Planning",
  "Cultural Heritage",
];

const GUIDES = [
  {
    id: "g1",
    name: "James Mwangi",
    avatar: "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFuJTIwcG9ydHJhaXQlMjBzbWlsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzYzNDQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "15+ years of Big Five tracking experience across East Africa. National Geographic contributor.",
    tags: ["Wildlife Photography", "Tracking & Bushcraft"],
    followers: 2340,
    lessons: 18,
    rating: 4.9,
    verified: true,
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1588442025058-dffe84001858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwY2xvc2UlMjB1cCUyMHBvcnRyYWl0JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzc2MzQ0OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "g2",
    name: "Amara Osei",
    avatar: "https://images.unsplash.com/photo-1728296944219-7f728a7305e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBvdXRkb29yJTIwZWR1Y2F0b3IlMjBuYXR1cmV8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "Ornithologist and bird watching specialist. Author of 'Wings of the Savanna'.",
    tags: ["Bird Watching", "Conservation"],
    followers: 1890,
    lessons: 24,
    rating: 4.8,
    verified: true,
    featured: true,
    coverImage: "https://images.unsplash.com/photo-1708015694119-850b776dee58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBiaXJkd2F0Y2hpbmclMjBndWlkZSUyMGJpbm9jdWxhcnN8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "g3",
    name: "David Kimathi",
    avatar: "https://images.unsplash.com/photo-1758599543230-652cc6831d69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMG91dGRvb3IlMjBjb25maWRlbnR8ZW58MXx8fHwxNzc2MzQ0OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "Wildlife conservation ranger turned educator. Passionate about preserving Africa's natural heritage.",
    tags: ["Conservation", "Safari Planning"],
    followers: 3120,
    lessons: 31,
    rating: 5.0,
    verified: true,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1759132567733-88a0837375c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkbGlmZSUyMGNvbnNlcnZhdGlvbiUyMHJhbmdlciUyMGFmcmljYW58ZW58MXx8fHwxNzc2MzQ0OTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    id: "g4",
    name: "Sarah Njeri",
    avatar: "https://images.unsplash.com/photo-1683130461600-7ce41d9c27cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGV4cGxvcmVyJTIwaGF0JTIwYWR2ZW50dXJlJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzc2MzQ0OTcwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    bio: "Cultural heritage specialist. Bridging indigenous knowledge with modern safari tourism.",
    tags: ["Cultural Heritage", "Safari Planning"],
    followers: 980,
    lessons: 12,
    rating: 4.7,
    verified: false,
    featured: false,
    coverImage: "https://images.unsplash.com/photo-1741850821397-5edb70742329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wZmlyZSUyMHN0b3J5dGVsbGluZyUyMHNhZmFyaSUyMGV2ZW5pbmd8ZW58MXx8fHwxNzc2MzQ0OTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

const LATEST_CONTENT = [
  {
    id: "c1",
    guideId: "g1",
    guideName: "James Mwangi",
    guideAvatar: GUIDES[0].avatar,
    title: "Mastering Safari Photography: Golden Hour Techniques",
    type: "video" as const,
    thumbnail: "https://images.unsplash.com/photo-1719234522378-c886e99351aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBndWlkZSUyMHRlYWNoaW5nJTIwd2lsZGxpZmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzYzNDQ5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "12:34",
    views: 4520,
    likes: 312,
    tags: ["Wildlife Photography"],
    free: true,
  },
  {
    id: "c2",
    guideId: "g2",
    guideName: "Amara Osei",
    guideAvatar: GUIDES[1].avatar,
    title: "Identifying East African Raptors: A Complete Field Guide",
    type: "text" as const,
    thumbnail: "https://images.unsplash.com/photo-1708015694119-850b776dee58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBiaXJkd2F0Y2hpbmclMjBndWlkZSUyMGJpbm9jdWxhcnN8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 2180,
    likes: 189,
    tags: ["Bird Watching"],
    free: true,
  },
  {
    id: "c3",
    guideId: "g3",
    guideName: "David Kimathi",
    guideAvatar: GUIDES[2].avatar,
    title: "Anti-Poaching Strategies: What Every Safari-Goer Should Know",
    type: "video" as const,
    thumbnail: "https://images.unsplash.com/photo-1759132567733-88a0837375c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkbGlmZSUyMGNvbnNlcnZhdGlvbiUyMHJhbmdlciUyMGFmcmljYW58ZW58MXx8fHwxNzc2MzQ0OTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "18:22",
    views: 6890,
    likes: 542,
    tags: ["Conservation"],
    free: false,
  },
  {
    id: "c4",
    guideId: "g1",
    guideName: "James Mwangi",
    guideAvatar: GUIDES[0].avatar,
    title: "Tracking the Big Five: Reading Animal Signs in the Bush",
    type: "video" as const,
    thumbnail: "https://images.unsplash.com/photo-1759128312246-0a18fae0d46a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVwaGFudCUyMGhlcmQlMjBhZnJpY2FuJTIwc2F2YW5uYSUyMGdvbGRlbnxlbnwxfHx8fDE3NzYzNDQ5Njh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "22:10",
    views: 8430,
    likes: 721,
    tags: ["Tracking & Bushcraft"],
    free: true,
  },
  {
    id: "c5",
    guideId: "g4",
    guideName: "Sarah Njeri",
    guideAvatar: GUIDES[3].avatar,
    title: "Maasai Traditions: The Spiritual Connection to Wildlife",
    type: "text" as const,
    thumbnail: "https://images.unsplash.com/photo-1741850821397-5edb70742329?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1wZmlyZSUyMHN0b3J5dGVsbGluZyUyMHNhZmFyaSUyMGV2ZW5pbmd8ZW58MXx8fHwxNzc2MzQ0OTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    views: 1540,
    likes: 98,
    tags: ["Cultural Heritage"],
    free: true,
  },
  {
    id: "c6",
    guideId: "g2",
    guideName: "Amara Osei",
    guideAvatar: GUIDES[1].avatar,
    title: "Night Safari: Nocturnal Predators of the Serengeti",
    type: "video" as const,
    thumbnail: "https://images.unsplash.com/photo-1765555825318-33cb79a72a18?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsZW9wYXJkJTIwdHJlZSUyMHJlc3RpbmclMjBzYWZhcml8ZW58MXx8fHwxNzc2MzQ0OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    duration: "15:45",
    views: 3210,
    likes: 267,
    tags: ["Wildlife Photography"],
    free: false,
  },
];

export function GuidesHub() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [activeTab, setActiveTab] = useState<"feed" | "guides">("feed");
  const [likedContent, setLikedContent] = useState<Set<string>>(new Set());

  const filteredGuides = GUIDES.filter((g) => {
    const matchesSearch =
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.bio.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || g.tags.includes(activeCategory);
    return matchesSearch && matchesCategory;
  });

  const filteredContent = LATEST_CONTENT.filter((c) => {
    const matchesSearch =
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.guideName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || c.tags.some((t) => t === activeCategory);
    return matchesSearch && matchesCategory;
  });

  const toggleLike = (id: string) => {
    setLikedContent((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1758599668652-291575a50dff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB3aWxkbGlmZSUyMHBob3RvZ3JhcGh5JTIwbGVzc29uJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NzYzNDQ5NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Guides Hub"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/80" />
        </div>
        <div className="max-w-7xl mx-auto relative z-10 text-center">
          <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm text-primary px-4 py-2 rounded-full mb-6 shadow-lg">
            <Sparkles className="w-4 h-4" />
            <span className="text-sm font-semibold">Learn from Africa's Best</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
            Guide Portfolios &<br />Learning Hub
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-10">
            Discover expert safari guides, watch their lessons, and learn the skills
            to make your next adventure extraordinary.
          </p>
          {/* Search */}
          <div className="max-w-2xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search guides, lessons, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white/95 backdrop-blur-sm shadow-xl border-2 border-transparent focus:border-primary focus:outline-none text-foreground"
            />
          </div>
        </div>
      </section>

      {/* Categories & Tabs - Sticky filter bar */}
      <section className="bg-white border-b border-border shadow-sm py-4 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-4">
          {/* Category Pills */}
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap transition-all text-sm font-medium ${
                  activeCategory === cat
                    ? "bg-primary text-white shadow-lg"
                    : "bg-muted text-muted-foreground hover:bg-primary/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Tab Toggle */}
          <div className="flex gap-3">
            <button
              onClick={() => setActiveTab("feed")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all text-sm font-medium ${
                activeTab === "feed"
                  ? "bg-primary text-white shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-primary/10"
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              Latest Content
            </button>
            <button
              onClick={() => setActiveTab("guides")}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl transition-all text-sm font-medium ${
                activeTab === "guides"
                  ? "bg-primary text-white shadow-lg"
                  : "bg-muted text-muted-foreground hover:bg-primary/10"
              }`}
            >
              <Users className="w-4 h-4" />
              Browse Guides
            </button>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="px-4 sm:px-6 lg:px-8 py-10 pb-16">
        <div className="max-w-7xl mx-auto">
          {activeTab === "feed" ? (
            <>
              {/* Featured Content - Top 2 large */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {filteredContent.slice(0, 2).map((content) => (
                  <Link
                    key={content.id}
                    to={`/guides/${content.guideId}`}
                    className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all h-[320px] border-2 border-transparent hover:border-primary/20"
                  >
                    <ImageWithFallback
                      src={content.thumbnail}
                      alt={content.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    {content.type === "video" && (
                      <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm text-white px-3 py-1 rounded-full text-xs flex items-center gap-1">
                        <Play className="w-3 h-3 fill-white" />
                        {content.duration}
                      </div>
                    )}
                    {!content.free && (
                      <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-bold">
                        Premium
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <img
                          src={content.guideAvatar}
                          alt={content.guideName}
                          className="w-8 h-8 rounded-full object-cover border-2 border-white"
                        />
                        <span className="text-white/90 text-sm">{content.guideName}</span>
                      </div>
                      <h3 className="text-xl font-bold text-white mb-3">{content.title}</h3>
                      <div className="flex items-center gap-4 text-white/70 text-sm">
                        <span className="flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                          {content.views.toLocaleString()}
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {content.likes}
                        </span>
                        <span className="bg-white/20 backdrop-blur-sm px-2 py-0.5 rounded-full text-xs">
                          {content.type === "video" ? "Video" : "Article"}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {/* Content Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredContent.slice(2).map((content) => (
                  <div
                    key={content.id}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-primary/20"
                  >
                    <Link to={`/guides/${content.guideId}`} className="relative block h-48">
                      <ImageWithFallback
                        src={content.thumbnail}
                        alt={content.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      {content.type === "video" && (
                        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-sm text-white px-2 py-1 rounded-full text-xs flex items-center gap-1">
                          <Play className="w-3 h-3 fill-white" />
                          {content.duration}
                        </div>
                      )}
                      {!content.free && (
                        <div className="absolute top-3 left-3 bg-primary text-white px-2 py-1 rounded-full text-xs font-bold">
                          Premium
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                        {content.type === "video" && (
                          <div className="w-14 h-14 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center">
                            <Play className="w-7 h-7 text-white fill-white" />
                          </div>
                        )}
                      </div>
                    </Link>
                    <div className="p-5">
                      <div className="flex items-center gap-2 mb-3">
                        <img
                          src={content.guideAvatar}
                          alt={content.guideName}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <Link
                          to={`/guides/${content.guideId}`}
                          className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          {content.guideName}
                        </Link>
                        <span className="ml-auto text-xs bg-muted px-2 py-0.5 rounded-full">
                          {content.type === "video" ? "Video" : "Article"}
                        </span>
                      </div>
                      <Link to={`/guides/${content.guideId}`}>
                        <h3 className="font-bold mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                          {content.title}
                        </h3>
                      </Link>
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <div className="flex items-center gap-3">
                          <span className="flex items-center gap-1">
                            <Eye className="w-3.5 h-3.5" />
                            {content.views.toLocaleString()}
                          </span>
                          <button
                            onClick={() => toggleLike(content.id)}
                            className="flex items-center gap-1 hover:text-red-500 transition-colors"
                          >
                            <Heart
                              className={`w-3.5 h-3.5 ${
                                likedContent.has(content.id)
                                  ? "fill-red-500 text-red-500"
                                  : ""
                              }`}
                            />
                            {content.likes + (likedContent.has(content.id) ? 1 : 0)}
                          </button>
                        </div>
                        {content.tags[0] && (
                          <span className="text-xs text-primary">{content.tags[0]}</span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredContent.length === 0 && (
                <div className="text-center py-16">
                  <Filter className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">No content matches your filters.</p>
                </div>
              )}
            </>
          ) : (
            <>
              {/* Featured Guides */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                {filteredGuides
                  .filter((g) => g.featured)
                  .map((guide) => (
                    <Link
                      key={guide.id}
                      to={`/guides/${guide.id}`}
                      className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all h-[300px] border-2 border-transparent hover:border-primary/20"
                    >
                      <ImageWithFallback
                        src={guide.coverImage}
                        alt={guide.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-6">
                        <div className="flex items-center gap-3 mb-3">
                          <img
                            src={guide.avatar}
                            alt={guide.name}
                            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-lg"
                          />
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-xl font-bold text-white">{guide.name}</h3>
                              {guide.verified && (
                                <BadgeCheck className="w-5 h-5 text-primary fill-primary/20" />
                              )}
                            </div>
                            <div className="flex items-center gap-1 text-yellow-400">
                              <Star className="w-4 h-4 fill-yellow-400" />
                              <span className="text-sm text-white">{guide.rating}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-white/80 text-sm mb-3 line-clamp-2">{guide.bio}</p>
                        <div className="flex items-center gap-4 text-white/70 text-sm">
                          <span className="flex items-center gap-1">
                            <Users className="w-4 h-4" />
                            {guide.followers.toLocaleString()} followers
                          </span>
                          <span className="flex items-center gap-1">
                            <BookOpen className="w-4 h-4" />
                            {guide.lessons} lessons
                          </span>
                        </div>
                      </div>
                    </Link>
                  ))}
              </div>

              {/* All Guides Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredGuides.map((guide) => (
                  <Link
                    key={guide.id}
                    to={`/guides/${guide.id}`}
                    className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all border-2 border-transparent hover:border-primary/20"
                  >
                    <div className="relative h-36">
                      <ImageWithFallback
                        src={guide.coverImage}
                        alt={guide.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    </div>
                    <div className="p-5 -mt-8 relative">
                      <img
                        src={guide.avatar}
                        alt={guide.name}
                        className="w-14 h-14 rounded-full object-cover border-3 border-white shadow-lg mb-3"
                      />
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-bold group-hover:text-primary transition-colors">
                          {guide.name}
                        </h3>
                        {guide.verified && (
                          <BadgeCheck className="w-4 h-4 text-primary fill-primary/20" />
                        )}
                      </div>
                      <div className="flex items-center gap-1 text-yellow-500 mb-2">
                        <Star className="w-3.5 h-3.5 fill-yellow-500" />
                        <span className="text-sm">{guide.rating}</span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{guide.bio}</p>
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {guide.tags.map((tag) => (
                          <span
                            key={tag}
                            className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                        <span>{guide.followers.toLocaleString()} followers</span>
                        <span>{guide.lessons} lessons</span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>

              {filteredGuides.length === 0 && (
                <div className="text-center py-16">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-lg text-muted-foreground">No guides match your search.</p>
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* Become a Guide CTA */}
      <section className="px-4 sm:px-6 lg:px-8 pb-16">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-primary to-accent rounded-3xl p-8 md:p-12 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Share Your Expertise</h2>
            <p className="text-lg text-white/90 max-w-2xl mx-auto mb-8">
              Are you a safari expert? Create your portfolio, upload lessons, and earn by sharing your
              knowledge with aspiring adventurers worldwide.
            </p>
            <Link
              to="/guides/create"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-primary rounded-2xl font-bold hover:bg-white/90 transition-all shadow-xl hover:scale-105"
            >
              Create Your Guide Profile
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}