import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { useNavigate } from "react-router";
import {
  Calendar,
  MessageSquare,
  Star,
  Eye,
  TrendingUp,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

const mockBookings = [
  {
    id: 1,
    date: "April 20, 2026",
    traveler: "Sarah Johnson",
    service: "3-Day Serengeti Safari",
    guests: 4,
    status: "confirmed",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    date: "April 22, 2026",
    traveler: "Michael Chen",
    service: "Wildlife Photography Tour",
    guests: 2,
    status: "pending",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    date: "April 25, 2026",
    traveler: "Emma Williams",
    service: "Sunset Game Drive",
    guests: 6,
    status: "confirmed",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

const mockMessages = [
  {
    id: 1,
    name: "Sarah Johnson",
    message: "Hi! Can we adjust the pickup time to 7 AM?",
    time: "10 mins ago",
    unread: true,
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    name: "Michael Chen",
    message: "What camera equipment do you recommend?",
    time: "1 hour ago",
    unread: true,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    name: "Emma Williams",
    message: "Thank you for the itinerary!",
    time: "3 hours ago",
    unread: false,
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
];

const mockReviews = [
  {
    id: 1,
    rating: 5,
    comment: "Incredible experience! John was knowledgeable and professional.",
    traveler: "David Martinez",
    date: "2 days ago",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    rating: 5,
    comment: "Best safari guide ever! Saw all the Big Five.",
    traveler: "Lisa Anderson",
    date: "5 days ago",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
  },
];

export function GuideDashboard() {
  const navigate = useNavigate();

  return (
    <div className="space-y-8 pb-20 lg:pb-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Welcome back, John! 👋</h1>
        <p className="text-gray-600">Here's what's happening with your safari tours today.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        <Card className="border-l-4 border-l-[#E67E22] hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>Upcoming Bookings</CardDescription>
              <Calendar className="w-5 h-5 text-[#E67E22]" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">5</div>
            <p className="text-xs text-gray-500 mt-1">Next 7 days</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>New Messages</CardDescription>
              <MessageSquare className="w-5 h-5 text-blue-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">3</div>
            <p className="text-xs text-gray-500 mt-1">Unread messages</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-yellow-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>New Reviews</CardDescription>
              <Star className="w-5 h-5 text-yellow-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">2</div>
            <p className="text-xs text-gray-500 mt-1">This week</p>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500 hover:shadow-lg transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <CardDescription>Profile Views</CardDescription>
              <Eye className="w-5 h-5 text-green-500" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">120</div>
            <p className="text-xs text-gray-500 mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +15% this week
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upcoming Bookings */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Upcoming Bookings</CardTitle>
                <CardDescription>Your next scheduled tours</CardDescription>
              </div>
              <Button
                variant="outline"
                onClick={() => navigate("/guide-dashboard/bookings")}
                className="hidden sm:flex"
              >
                View All
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:border-[#E67E22] hover:shadow-md transition-all cursor-pointer"
                  onClick={() => navigate("/guide-dashboard/bookings")}
                >
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={booking.avatar} />
                    <AvatarFallback>{booking.traveler.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="font-semibold truncate">{booking.traveler}</p>
                        <p className="text-sm text-gray-600 truncate">{booking.service}</p>
                      </div>
                      <Badge
                        className={`flex-shrink-0 ${
                          booking.status === "confirmed"
                            ? "bg-green-100 text-green-800 hover:bg-green-100"
                            : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                        }`}
                      >
                        {booking.status === "confirmed" ? (
                          <CheckCircle2 className="w-3 h-3 mr-1" />
                        ) : (
                          <Clock className="w-3 h-3 mr-1" />
                        )}
                        {booking.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {booking.date}
                      </span>
                      <span>{booking.guests} guests</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/guide-dashboard/bookings")}
              className="w-full mt-4 sm:hidden"
            >
              View All Bookings
            </Button>
          </CardContent>
        </Card>

        {/* Recent Messages */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Messages</CardTitle>
            <CardDescription>Latest traveler inquiries</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {mockMessages.map((message) => (
                <div
                  key={message.id}
                  className={`p-3 rounded-lg cursor-pointer transition-all ${
                    message.unread
                      ? "bg-[#E67E22]/5 border border-[#E67E22]/20 hover:border-[#E67E22]"
                      : "bg-gray-50 hover:bg-gray-100"
                  }`}
                  onClick={() => navigate("/guide-dashboard/messages")}
                >
                  <div className="flex items-start gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={message.avatar} />
                      <AvatarFallback>{message.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-semibold text-sm">{message.name}</p>
                        {message.unread && (
                          <div className="w-2 h-2 rounded-full bg-[#E67E22] flex-shrink-0"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">{message.message}</p>
                      <p className="text-xs text-gray-500 mt-1">{message.time}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Button
              onClick={() => navigate("/guide-dashboard/messages")}
              className="w-full mt-4 bg-[#E67E22] hover:bg-[#D35400]"
            >
              View All Messages
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Reviews */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Recent Reviews</CardTitle>
              <CardDescription>What travelers are saying about you</CardDescription>
            </div>
            <Button
              variant="outline"
              onClick={() => navigate("/guide-dashboard/reviews")}
            >
              View All
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mockReviews.map((review) => (
              <div
                key={review.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-[#E67E22] hover:shadow-md transition-all"
              >
                <div className="flex items-center gap-3 mb-3">
                  <Avatar>
                    <AvatarImage src={review.avatar} />
                    <AvatarFallback>{review.traveler.charAt(0)}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="font-semibold">{review.traveler}</p>
                    <div className="flex items-center gap-1">
                      {Array.from({ length: review.rating }).map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  <span className="text-xs text-gray-500">{review.date}</span>
                </div>
                <p className="text-sm text-gray-700">{review.comment}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
