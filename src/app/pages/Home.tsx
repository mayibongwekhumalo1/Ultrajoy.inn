import { SearchBar } from "../components/SearchBar";
import {
  Sparkles,
  TrendingUp,
  Award,
  Zap,
  ArrowRight,
  Star,
  BookOpen,
  Users,
  Camera,
  CheckCircle,
  BadgeCheck,
  Play,
  Upload,
  Globe,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Link } from "react-router";

const FEATURED_EXPERIENCES = [
  {
    id: "1",
    title: "Serengeti Safari Experts",
    subtitle: "Big Five Photography Tours",
    image: "https://images.unsplash.com/photo-1535757596010-06fbdd41fd42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB0b3VyJTIwZ3VpZGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzYzMzQyNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "$250",
    rating: 4.9,
    tag: "Most Popular",
  },
  {
    id: "2",
    title: "Maasai Mara Luxury",
    subtitle: "5-Star Lodge Experience",
    image: "https://images.unsplash.com/photo-1764977224678-65ab06ea020a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWZhcmklMjBsb2RnZSUyMGFjY29tbW9kYXRpb258ZW58MXx8fHwxNzc2MzM0MjY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "$450",
    rating: 5.0,
    tag: "Luxury",
  },
  {
    id: "3",
    title: "Hot Air Balloon Safari",
    subtitle: "Sky High Adventures",
    image: "https://images.unsplash.com/photo-1678461048112-2bb5298f7187?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob3QlMjBhaXIlMjBiYWxsb29uJTIwc2FmYXJpJTIwYWZyaWNhfGVufDF8fHx8MTc3NjMzNDk0OXww&ixlib=rb-4.1.0&q=80&w=1080",
    price: "$380",
    rating: 4.8,
    tag: "Unique",
  },
  {
    id: "4",
    title: "Cheetah Tracking",
    subtitle: "Speed & Agility Tours",
    image: "https://images.unsplash.com/photo-1651075545475-8408e32a293a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaGVldGFoJTIwcnVubmluZyUyMHNhZmFyaXxlbnwxfHx8fDE3NzYzMzQ5NTB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "$320",
    rating: 4.9,
    tag: "Adventure",
  },
  {
    id: "5",
    title: "Great Migration",
    subtitle: "Witness Nature's Spectacle",
    image: "https://images.unsplash.com/photo-1772290950788-68fc6fb1f083?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6ZWJyYSUyMGhlcmQlMjBtaWdyYXRpb258ZW58MXx8fHwxNzc2MzM0OTUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    price: "$800",
    rating: 5.0,
    tag: "Epic",
  },
];

const STATS = [
  { value: "10K+", label: "Happy Travelers" },
  { value: "500+", label: "Expert Guides" },
  { value: "4.9", label: "Average Rating" },
  { value: "50+", label: "Destinations" },
];

const GUIDE_STEPS = [
  {
    step: 1,
    icon: <Users className="w-7 h-7 text-white" />,
    title: "Create Your Profile",
    desc: "Sign up and fill in your bio, areas of expertise, certifications, and a professional photo.",
    color: "from-primary to-accent",
  },
  {
    step: 2,
    icon: <Camera className="w-7 h-7 text-white" />,
    title: "Build Your Portfolio",
    desc: "Upload safari photos, past tours, and testimonials to build credibility with travelers.",
    color: "from-accent to-orange-400",
  },
  {
    step: 3,
    icon: <Upload className="w-7 h-7 text-white" />,
    title: "Upload Lessons",
    desc: "Share expertise through videos, articles, and guides on tracking, photography, and more.",
    color: "from-orange-400 to-primary",
  },
  {
    step: 4,
    icon: <BadgeCheck className="w-7 h-7 text-white" />,
    title: "Get Verified",
    desc: "Submit your certifications for review. We verify every guide to maintain quality standards.",
    color: "from-primary to-accent",
  },
  {
    step: 5,
    icon: <Globe className="w-7 h-7 text-white" />,
    title: "Go Live & Earn",
    desc: "Your profile goes live to thousands of safari enthusiasts. Accept bookings and grow.",
    color: "from-accent to-primary",
  },
];

const FEATURED_GUIDES = [
  {
    id: "g1",
    name: "James Mwangi",
    specialty: "Wildlife Photography",
    rating: 4.9,
    followers: 2340,
    avatar:
      "https://images.unsplash.com/photo-1668752600261-e56e7f3780b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwbWFuJTIwcG9ydHJhaXQlMjBzbWlsZSUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NzYzNDQ5NzB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    cover:
      "https://images.unsplash.com/photo-1588442025058-dffe84001858?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwY2xvc2UlMjB1cCUyMHBvcnRyYWl0JTIwd2lsZGxpZmV8ZW58MXx8fHwxNzc2MzQ0OTY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: 18,
    verified: true,
  },
  {
    id: "g2",
    name: "Amara Osei",
    specialty: "Bird Watching",
    rating: 4.8,
    followers: 1890,
    avatar:
      "https://images.unsplash.com/photo-1728296944219-7f728a7305e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwd29tYW4lMjBvdXRkb29yJTIwZWR1Y2F0b3IlMjBuYXR1cmV8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    cover:
      "https://images.unsplash.com/photo-1708015694119-850b776dee58?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBiaXJkd2F0Y2hpbmclMjBndWlkZSUyMGJpbm9jdWxhcnN8ZW58MXx8fHwxNzc2MzQ0OTYzfDA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: 24,
    verified: true,
  },
  {
    id: "g3",
    name: "David Kimathi",
    specialty: "Conservation",
    rating: 5.0,
    followers: 3120,
    avatar:
      "https://images.unsplash.com/photo-1758599543230-652cc6831d69?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBtYW4lMjBwb3J0cmFpdCUyMG91dGRvb3IlMjBjb25maWRlbnR8ZW58MXx8fHwxNzc2MzQ0OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    cover:
      "https://images.unsplash.com/photo-1759132567733-88a0837375c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aWxkbGlmZSUyMGNvbnNlcnZhdGlvbiUyMHJhbmdlciUyMGFmcmljYW58ZW58MXx8fHwxNzc2MzQ0OTY0fDA&ixlib=rb-4.1.0&q=80&w=1080",
    lessons: 31,
    verified: true,
  },
];

export function Home() {
  return (
    <div className="overflow-hidden bg-white">
      {/* ===== HERO SECTION ===== */}
      <section className="relative px-4 sm:px-6 lg:px-8 py-20 md:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1759213997390-da57e76726f9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2FmYXJpJTIwc3Vuc2V0JTIwbGFuZHNjYXBlJTIwZWxlcGhhbnRzfGVufDF8fHx8MTc3NjMzNTI3OHww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="African Safari Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-12 md:mb-16">
            <div className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-sm text-primary px-4 py-2 rounded-full mb-6 shadow-lg">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-semibold">Africa's #1 Safari Booking Platform</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 text-white drop-shadow-2xl">
              Your Dream Safari
              <br />
              Starts Here
            </h1>
            <p className="text-lg md:text-xl text-white/95 drop-shadow-lg max-w-2xl mx-auto mb-8">
              Book unforgettable experiences with trusted guides and premium lodges across Africa's most stunning landscapes
            </p>
            <div className="max-w-4xl mx-auto">
              <SearchBar />
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white -mt-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {STATS.map((stat, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 md:p-8 border-2 border-primary/10 shadow-lg hover:shadow-xl hover:border-primary/30 transition-all"
              >
                <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
                  {stat.value}
                </div>
                <div className="text-sm md:text-base text-muted-foreground font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURED EXPERIENCES - BENTO GRID ===== */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Featured Experiences
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Discover our most popular safari adventures
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 gap-4 md:gap-6 auto-rows-[280px]">
            {/* Large card */}
            <Link
              to={`/provider/${FEATURED_EXPERIENCES[0].id}`}
              className="md:col-span-3 md:row-span-2 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20"
            >
              <ImageWithFallback
                src={FEATURED_EXPERIENCES[0].image}
                alt={FEATURED_EXPERIENCES[0].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute top-6 left-6">
                <span className="bg-primary text-primary-foreground px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {FEATURED_EXPERIENCES[0].tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="flex items-center gap-2 text-white/90 mb-3">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold">{FEATURED_EXPERIENCES[0].rating}</span>
                  <span className="text-sm text-white/70">(500+ reviews)</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{FEATURED_EXPERIENCES[0].title}</h3>
                <p className="text-white/90 mb-4 text-sm md:text-base">{FEATURED_EXPERIENCES[0].subtitle}</p>
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-sm text-white/70">From </span>
                    <span className="text-3xl font-bold text-white">{FEATURED_EXPERIENCES[0].price}</span>
                    <span className="text-white/70">/day</span>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-primary transition-colors">
                    <ArrowRight className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to={`/provider/${FEATURED_EXPERIENCES[1].id}`}
              className="md:col-span-3 md:row-span-1 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20"
            >
              <ImageWithFallback
                src={FEATURED_EXPERIENCES[1].image}
                alt={FEATURED_EXPERIENCES[1].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="bg-gradient-to-r from-secondary to-amber-400 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  {FEATURED_EXPERIENCES[1].tag}
                </span>
              </div>
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <div className="flex items-center gap-2 text-white/90 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-sm">{FEATURED_EXPERIENCES[1].rating}</span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-2">{FEATURED_EXPERIENCES[1].title}</h3>
                <p className="text-sm text-white/90 mb-3">{FEATURED_EXPERIENCES[1].subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-white">
                    {FEATURED_EXPERIENCES[1].price}
                    <span className="text-sm text-white/70">/day</span>
                  </span>
                  <ArrowRight className="w-5 h-5 text-white group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </Link>

            <Link
              to={`/provider/${FEATURED_EXPERIENCES[2].id}`}
              className="md:col-span-2 md:row-span-1 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20"
            >
              <ImageWithFallback
                src={FEATURED_EXPERIENCES[2].image}
                alt={FEATURED_EXPERIENCES[2].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute top-4 left-4">
                <span className="bg-accent text-accent-foreground px-3 py-1.5 rounded-full text-xs font-bold shadow-lg">
                  {FEATURED_EXPERIENCES[2].tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <div className="flex items-center gap-1 text-white/90 mb-2">
                  <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-sm">{FEATURED_EXPERIENCES[2].rating}</span>
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{FEATURED_EXPERIENCES[2].title}</h3>
                <p className="text-xs text-white/80 mb-3 line-clamp-1">{FEATURED_EXPERIENCES[2].subtitle}</p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-white">
                    {FEATURED_EXPERIENCES[2].price}
                    <span className="text-xs text-white/70">/day</span>
                  </span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </Link>

            <Link
              to={`/provider/${FEATURED_EXPERIENCES[3].id}`}
              className="md:col-span-1 md:row-span-1 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20"
            >
              <ImageWithFallback
                src={FEATURED_EXPERIENCES[3].image}
                alt={FEATURED_EXPERIENCES[3].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <div className="absolute top-3 left-3">
                <span className="bg-primary text-primary-foreground px-2 py-1 rounded-full text-xs font-bold shadow-lg">
                  {FEATURED_EXPERIENCES[3].tag}
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center gap-1 text-white/90 mb-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="font-bold text-xs">{FEATURED_EXPERIENCES[3].rating}</span>
                </div>
                <h3 className="text-sm font-bold text-white mb-1 line-clamp-2">{FEATURED_EXPERIENCES[3].title}</h3>
                <span className="text-lg font-bold text-white block">{FEATURED_EXPERIENCES[3].price}</span>
              </div>
            </Link>

            <Link
              to={`/provider/${FEATURED_EXPERIENCES[4].id}`}
              className="md:col-span-6 md:row-span-1 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20"
            >
              <ImageWithFallback
                src={FEATURED_EXPERIENCES[4].image}
                alt={FEATURED_EXPERIENCES[4].title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-transparent" />
              <div className="absolute top-6 left-6">
                <span className="bg-gradient-to-r from-primary to-accent text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
                  {FEATURED_EXPERIENCES[4].tag}
                </span>
              </div>
              <div className="absolute inset-0 p-6 md:p-8 flex flex-col justify-end">
                <div className="max-w-3xl">
                  <div className="flex items-center gap-2 text-white/90 mb-3">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold">{FEATURED_EXPERIENCES[4].rating}</span>
                    <span className="text-sm text-white/70">(1000+ reviews)</span>
                  </div>
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-3">{FEATURED_EXPERIENCES[4].title}</h3>
                  <p className="text-white/90 mb-4 text-base md:text-lg">{FEATURED_EXPERIENCES[4].subtitle}</p>
                  <div className="flex items-center gap-6">
                    <div>
                      <span className="text-sm text-white/70">Starting from </span>
                      <span className="text-3xl md:text-4xl font-bold text-white">{FEATURED_EXPERIENCES[4].price}</span>
                      <span className="text-white/70">/person</span>
                    </div>
                    <button className="px-6 py-3 bg-primary hover:bg-accent text-white rounded-xl font-bold transition-all flex items-center gap-2 group-hover:gap-3">
                      Book Now
                      <ArrowRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* ===== GUIDES HUB FEATURE SECTION ===== */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-primary/5">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
                <Play className="w-4 h-4 fill-primary" />
                <span className="text-sm font-semibold">New Feature</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold mb-3 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Meet Our Guides Hub
              </h2>
              <p className="text-lg text-muted-foreground max-w-xl">
                Learn from Africa's finest safari experts. Watch lessons, follow guides, and deepen your knowledge before your next adventure.
              </p>
            </div>
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-primary text-white rounded-2xl font-bold hover:bg-accent transition-all hover:scale-105 shadow-lg whitespace-nowrap flex-shrink-0"
            >
              Explore Guides Hub
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>

          {/* Guides Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {FEATURED_GUIDES.map((guide) => (
              <Link
                key={guide.id}
                to={`/guides/${guide.id}`}
                className="group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-primary/20 h-[340px]"
              >
                <ImageWithFallback
                  src={guide.cover}
                  alt={guide.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={guide.avatar}
                      alt={guide.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-lg"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-white font-bold">{guide.name}</span>
                        {guide.verified && (
                          <BadgeCheck className="w-4 h-4 text-primary fill-primary/30" />
                        )}
                      </div>
                      <span className="text-white/70 text-sm">{guide.specialty}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-white/80 text-sm">
                    <span className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                      {guide.rating}
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-3.5 h-3.5" />
                      {guide.followers.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5" />
                      {guide.lessons} lessons
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          {/* Hub Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "120+", label: "Expert Guides", icon: <Users className="w-5 h-5 text-primary" /> },
              { value: "850+", label: "Free Lessons", icon: <Play className="w-5 h-5 text-primary" /> },
              { value: "40K+", label: "Learners", icon: <Globe className="w-5 h-5 text-primary" /> },
              { value: "7", label: "Specialties", icon: <BookOpen className="w-5 h-5 text-primary" /> },
            ].map((stat, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-5 border-2 border-primary/10 shadow-md hover:shadow-lg hover:border-primary/30 transition-all flex items-center gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <div className="text-xl font-bold text-foreground">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== BECOME A GUIDE - STEP-BY-STEP ===== */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-white relative overflow-hidden">
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/5 rounded-full translate-y-1/3 -translate-x-1/4 pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Header */}
          <div className="text-center mb-14">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-4">
              <BadgeCheck className="w-4 h-4" />
              <span className="text-sm font-semibold">Join as a Guide</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Become a Verified Guide
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Share your safari expertise with the world. Follow these five simple steps to create your professional guide profile and start earning.
            </p>
          </div>

          {/* Steps */}
          <div className="relative">
            {/* Connecting dashed line (desktop) */}
            <div className="hidden lg:block absolute top-11 left-[10%] right-[10%] h-px border-t-2 border-dashed border-primary/20" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-4">
              {GUIDE_STEPS.map((step, index) => (
                <div key={step.step} className="relative flex flex-col items-center text-center group">
                  {/* Icon block */}
                  <div
                    className={`relative w-22 h-22 w-[88px] h-[88px] rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-5 shadow-xl group-hover:scale-110 transition-transform duration-300`}
                  >
                    {step.icon}
                    {/* Step number badge */}
                    <span className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-white border-2 border-primary text-primary text-xs font-bold flex items-center justify-center shadow-md">
                      {step.step}
                    </span>
                  </div>

                  {/* Arrow between (desktop only, not last) */}
                  {index < GUIDE_STEPS.length - 1 && (
                    <div className="hidden lg:flex absolute top-[42px] -right-3 z-10">
                      <div className="w-6 h-6 rounded-full bg-white border border-primary/30 flex items-center justify-center shadow-sm">
                        <ArrowRight className="w-3 h-3 text-primary" />
                      </div>
                    </div>
                  )}

                  <h3 className="font-bold text-foreground mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Banner */}
          <div className="mt-16 rounded-3xl overflow-hidden shadow-2xl">
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1719234522378-c886e99351aa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBndWlkZSUyMHRlYWNoaW5nJTIwd2lsZGxpZmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NzYzNDQ5NjF8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Become a Guide"
                className="w-full h-64 md:h-72 object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/75 to-black/40" />
              <div className="absolute inset-0 flex flex-col md:flex-row items-center justify-between gap-6 p-8 md:p-12">
                <div className="flex-1">
                  <h3 className="text-2xl md:text-4xl font-bold text-white mb-3">
                    Ready to Share Your Expertise?
                  </h3>
                  <p className="text-white/85 text-base md:text-lg max-w-lg mb-5">
                    Join 500+ verified guides already earning on Ultrajoy. Your knowledge is your passport to global impact.
                  </p>
                  <div className="flex flex-wrap items-center gap-5">
                    <div className="flex items-center gap-1.5 text-white/80 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Free to join
                    </div>
                    <div className="flex items-center gap-1.5 text-white/80 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Keep 85% of earnings
                    </div>
                    <div className="flex items-center gap-1.5 text-white/80 text-sm">
                      <CheckCircle className="w-4 h-4 text-primary" />
                      Global reach
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-3 flex-shrink-0 w-full md:w-auto">
                  <Link
                    to="/guides/create"
                    className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-accent text-white rounded-2xl font-bold transition-all hover:scale-105 shadow-xl"
                  >
                    Create Guide Profile
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                  <Link
                    to="/guides"
                    className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white/15 backdrop-blur-sm border border-white/30 text-white rounded-2xl font-medium hover:bg-white/25 transition-all"
                  >
                    Browse Guide Examples
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== WHY CHOOSE US ===== */}
      <section className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Why Choose Ultrajoy?
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We make booking your dream safari effortless and secure
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Feature 1 - With Image */}
            <div className="lg:col-span-2 lg:row-span-2 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1674909073723-e74e82810733?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZXJpZmllZCUyMGV4cGVydCUyMGd1aWRlJTIwc2FmYXJpJTIwYWZyaWNhfGVufDF8fHx8MTc3NjM0MjMwNXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Verified Safari Expert"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <div className="inline-flex items-center gap-2 bg-primary/90 backdrop-blur-sm px-4 py-2 rounded-full mb-4">
                  <Award className="w-5 h-5 text-white" />
                  <span className="text-white font-bold text-sm">Premium Quality</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold mb-3 text-white">Verified Excellence</h3>
                <p className="text-white/90 mb-6">
                  All providers are thoroughly vetted and certified. Every guide and lodge meets our strict quality standards for your safety and satisfaction.
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-white/90 text-sm">100% Verified Providers</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-white/90 text-sm">Safety Certified</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span className="text-white/90 text-sm">Licensed & Experienced Guides</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="lg:col-span-2 group relative rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1689917904276-3bf3d688704c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWZhcmklMjBsb2RnZSUyMHN1bnNldHxlbnwxfHx8fDE3NzYzNDIzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Best Prices"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="inline-flex items-center gap-2 bg-secondary/90 backdrop-blur-sm px-3 py-2 rounded-full mb-3">
                  <TrendingUp className="w-4 h-4 text-white" />
                  <span className="text-white font-bold text-xs">Best Value</span>
                </div>
                <h3 className="text-xl font-bold mb-2 text-white">Transparent Pricing</h3>
                <p className="text-white/90 text-sm">
                  Competitive pricing with no hidden costs. Get the best value for your safari adventure.
                </p>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white rounded-3xl p-8 border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-primary flex items-center justify-center mb-6 shadow-lg">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Booking</h3>
              <p className="text-muted-foreground">
                Book in minutes with instant confirmation. Simple, fast, and hassle-free process.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl p-8 border-2 border-primary/10 hover:border-primary/30 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-6 shadow-lg">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
              <p className="text-muted-foreground mb-4">
                Expert assistance whenever you need it. We're here to help you plan the perfect safari.
              </p>
              <Link
                to="/search"
                className="inline-flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all group"
              >
                Get Started <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="relative py-16 md:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1770982399888-ab9277e2c538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBqZWVwJTIwYWR2ZW50dXJlJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3NjM0MjMwN3ww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Safari Adventure"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/70 to-black/80" />
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full mb-6 border border-white/20">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-bold text-white">Start Your Journey Today</span>
              </div>
              <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
                Ready for Your Adventure?
              </h2>
              <p className="text-lg md:text-xl text-white/90 mb-8">
                Join 10,000+ travelers who've discovered extraordinary experiences with Ultrajoy. From breathtaking wildlife encounters to luxury safari lodges, your perfect African adventure awaits.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/search"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-accent text-white rounded-2xl font-bold transition-all hover:scale-105 shadow-xl"
                >
                  Explore Safaris
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 backdrop-blur-sm border-2 border-white text-white rounded-2xl font-bold hover:bg-white/20 transition-all"
                >
                  Become a Provider
                </Link>
              </div>
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-48">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1758599668652-291575a50dff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHRyYXZlbGVycyUyMHNhZmFyaSUyMGdyb3VwfGVufDF8fHx8MTc3NjM0MjMwNnww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Happy Travelers"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">Happy Travelers</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-64">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1760199078626-d295728e9b1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2FmYXJpJTIwYWR2ZW50dXJlJTIwd2lsZGxpZmV8ZW58MXx8fHwxNzc2MzQyMzA3fDA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Wildlife Adventure"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">Wildlife Encounters</p>
                  </div>
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-64">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1689917904276-3bf3d688704c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWZhcmklMjBsb2RnZSUyMHN1bnNldHxlbnwxfHx8fDE3NzYzNDIzMDZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Luxury Lodges"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">Luxury Lodges</p>
                  </div>
                </div>
                <div className="relative rounded-2xl overflow-hidden shadow-2xl h-48">
                  <ImageWithFallback
                    src="https://images.unsplash.com/photo-1770982399888-ab9277e2c538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBqZWVwJTIwYWR2ZW50dXJlJTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3NjM0MjMwN3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Safari Expeditions"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-white font-bold text-sm">Epic Expeditions</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}