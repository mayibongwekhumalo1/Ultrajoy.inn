import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "../components/ui/dialog";
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  CheckCircle2,
  XCircle,
  MessageSquare,
  DollarSign,
  FileText,
} from "lucide-react";

const mockBookings = [
  {
    id: 1,
    date: "April 20, 2026",
    time: "6:00 AM",
    traveler: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "+1 234-567-8900",
    service: "3-Day Serengeti Safari",
    location: "Serengeti National Park",
    guests: 4,
    status: "confirmed",
    amount: "$2,400",
    paymentStatus: "paid",
    notes: "Interested in seeing the big cats. Prefers early morning drives.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
  },
  {
    id: 2,
    date: "April 22, 2026",
    time: "7:30 AM",
    traveler: "Michael Chen",
    email: "mchen@email.com",
    phone: "+1 345-678-9012",
    service: "Wildlife Photography Tour",
    location: "Ngorongoro Crater",
    guests: 2,
    status: "pending",
    amount: "$1,200",
    paymentStatus: "pending",
    notes: "Professional photographer. Needs extra time for shots.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
  },
  {
    id: 3,
    date: "April 25, 2026",
    time: "5:30 PM",
    traveler: "Emma Williams",
    service: "Sunset Game Drive",
    email: "emma.w@email.com",
    phone: "+1 456-789-0123",
    location: "Maasai Mara",
    guests: 6,
    status: "confirmed",
    amount: "$1,800",
    paymentStatus: "paid",
    notes: "Family trip with young children (ages 8-14).",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
  },
  {
    id: 4,
    date: "April 18, 2026",
    time: "6:30 AM",
    traveler: "David Martinez",
    email: "david.m@email.com",
    phone: "+1 567-890-1234",
    service: "Big Five Safari Experience",
    location: "Tarangire National Park",
    guests: 3,
    status: "completed",
    amount: "$1,500",
    paymentStatus: "paid",
    notes: "First-time safari visitors from Spain.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
  },
];

export function GuideBookings() {
  const [selectedBooking, setSelectedBooking] = useState<typeof mockBookings[0] | null>(null);
  const [activeTab, setActiveTab] = useState("upcoming");

  const filterBookings = (status: string) => {
    if (status === "upcoming") {
      return mockBookings.filter((b) => b.status === "confirmed" || b.status === "pending");
    }
    if (status === "pending") {
      return mockBookings.filter((b) => b.status === "pending");
    }
    if (status === "completed") {
      return mockBookings.filter((b) => b.status === "completed");
    }
    return mockBookings;
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-green-100 text-green-800 hover:bg-green-100";
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-100";
      case "completed":
        return "bg-blue-100 text-blue-800 hover:bg-blue-100";
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-100";
    }
  };

  const handleAcceptBooking = (id: number) => {
    console.log("Accept booking:", id);
    setSelectedBooking(null);
  };

  const handleDeclineBooking = (id: number) => {
    console.log("Decline booking:", id);
    setSelectedBooking(null);
  };

  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl lg:text-4xl font-bold mb-2">Bookings</h1>
        <p className="text-gray-600">Manage your safari tour bookings</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-[#E67E22]">
              {mockBookings.filter((b) => b.status === "confirmed" || b.status === "pending").length}
            </div>
            <p className="text-sm text-gray-600 mt-1">Upcoming</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-yellow-600">
              {mockBookings.filter((b) => b.status === "pending").length}
            </div>
            <p className="text-sm text-gray-600 mt-1">Pending</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-green-600">
              {mockBookings.filter((b) => b.status === "confirmed").length}
            </div>
            <p className="text-sm text-gray-600 mt-1">Confirmed</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-2xl font-bold text-blue-600">
              {mockBookings.filter((b) => b.status === "completed").length}
            </div>
            <p className="text-sm text-gray-600 mt-1">Completed</p>
          </CardContent>
        </Card>
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Bookings</CardTitle>
          <CardDescription>View and manage your tour bookings</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab}>
            <TabsList className="w-full justify-start mb-6">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="upcoming">Upcoming</TabsTrigger>
              <TabsTrigger value="pending">Pending</TabsTrigger>
              <TabsTrigger value="completed">Completed</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="space-y-4">
              {/* Desktop Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Date & Time
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Traveler
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Service
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Guests
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Status
                      </th>
                      <th className="text-left py-3 px-4 font-semibold text-sm text-gray-600">
                        Action
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filterBookings(activeTab).map((booking) => (
                      <tr
                        key={booking.id}
                        className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                      >
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2 text-sm">
                            <Calendar className="w-4 h-4 text-gray-400" />
                            <div>
                              <div className="font-medium">{booking.date}</div>
                              <div className="text-gray-500 text-xs">{booking.time}</div>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-3">
                            <Avatar className="w-8 h-8">
                              <AvatarImage src={booking.avatar} />
                              <AvatarFallback>{booking.traveler.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <span className="font-medium text-sm">{booking.traveler}</span>
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="text-sm">{booking.service}</div>
                          <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3" />
                            {booking.location}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-1 text-sm">
                            <Users className="w-4 h-4 text-gray-400" />
                            {booking.guests}
                          </div>
                        </td>
                        <td className="py-4 px-4">
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                        </td>
                        <td className="py-4 px-4">
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedBooking(booking)}
                          >
                            View Details
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile Cards */}
              <div className="md:hidden space-y-4">
                {filterBookings(activeTab).map((booking) => (
                  <Card
                    key={booking.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setSelectedBooking(booking)}
                  >
                    <CardContent className="pt-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <Avatar>
                            <AvatarImage src={booking.avatar} />
                            <AvatarFallback>{booking.traveler.charAt(0)}</AvatarFallback>
                          </Avatar>
                          <div>
                            <p className="font-semibold">{booking.traveler}</p>
                            <p className="text-sm text-gray-600">{booking.service}</p>
                          </div>
                        </div>
                        <Badge className={getStatusColor(booking.status)}>
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="space-y-2 text-sm">
                        <div className="flex items-center gap-2 text-gray-600">
                          <Calendar className="w-4 h-4" />
                          {booking.date} at {booking.time}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <MapPin className="w-4 h-4" />
                          {booking.location}
                        </div>
                        <div className="flex items-center gap-2 text-gray-600">
                          <Users className="w-4 h-4" />
                          {booking.guests} guests
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Booking Details Dialog */}
      <Dialog open={!!selectedBooking} onOpenChange={() => setSelectedBooking(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Booking Details</DialogTitle>
            <DialogDescription>Complete information for this booking</DialogDescription>
          </DialogHeader>

          {selectedBooking && (
            <div className="space-y-6">
              {/* Traveler Info */}
              <div className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                <Avatar className="w-16 h-16">
                  <AvatarImage src={selectedBooking.avatar} />
                  <AvatarFallback>{selectedBooking.traveler.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <p className="font-semibold text-lg">{selectedBooking.traveler}</p>
                  <p className="text-sm text-gray-600">{selectedBooking.email}</p>
                  <p className="text-sm text-gray-600">{selectedBooking.phone}</p>
                </div>
              </div>

              {/* Service Details */}
              <div className="space-y-4">
                <h3 className="font-semibold">Service Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Service</p>
                      <p className="font-medium">{selectedBooking.service}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Calendar className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Date & Time</p>
                      <p className="font-medium">{selectedBooking.date}</p>
                      <p className="text-sm text-gray-500">{selectedBooking.time}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="font-medium">{selectedBooking.location}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Users className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Number of Guests</p>
                      <p className="font-medium">{selectedBooking.guests} guests</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <DollarSign className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Amount</p>
                      <p className="font-medium">{selectedBooking.amount}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-gray-400 mt-0.5" />
                    <div>
                      <p className="text-sm text-gray-600">Payment Status</p>
                      <Badge
                        className={
                          selectedBooking.paymentStatus === "paid"
                            ? "bg-green-100 text-green-800 hover:bg-green-100"
                            : "bg-yellow-100 text-yellow-800 hover:bg-yellow-100"
                        }
                      >
                        {selectedBooking.paymentStatus}
                      </Badge>
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Notes */}
              {selectedBooking.notes && (
                <div>
                  <h3 className="font-semibold mb-2">Special Notes</h3>
                  <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-gray-700">{selectedBooking.notes}</p>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-200">
                <Button className="flex-1 bg-[#E67E22] hover:bg-[#D35400]">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message Traveler
                </Button>
                {selectedBooking.status === "pending" && (
                  <>
                    <Button
                      className="flex-1 bg-green-600 hover:bg-green-700"
                      onClick={() => handleAcceptBooking(selectedBooking.id)}
                    >
                      <CheckCircle2 className="w-4 h-4 mr-2" />
                      Accept
                    </Button>
                    <Button
                      variant="outline"
                      className="flex-1 text-red-600 border-red-600 hover:bg-red-50"
                      onClick={() => handleDeclineBooking(selectedBooking.id)}
                    >
                      <XCircle className="w-4 h-4 mr-2" />
                      Decline
                    </Button>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
