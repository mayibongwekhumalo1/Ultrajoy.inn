import { useState } from "react";
import { Upload, Calendar, DollarSign, Users, Star, Plus, Edit2 } from "lucide-react";

const MOCK_BOOKINGS = [
  {
    id: "1",
    guestName: "Sarah Johnson",
    service: "Full Day Safari",
    date: "2026-04-20",
    guests: 2,
    status: "confirmed",
    amount: 500,
  },
  {
    id: "2",
    guestName: "Michael Chen",
    service: "Photography Safari",
    date: "2026-04-22",
    guests: 4,
    status: "pending",
    amount: 1400,
  },
  {
    id: "3",
    guestName: "Emma Williams",
    service: "Multi-Day Adventure",
    date: "2026-04-25",
    guests: 2,
    status: "confirmed",
    amount: 1600,
  },
];

export function ProviderDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="bg-card border border-border rounded-xl mb-6 overflow-hidden">
          <div className="flex overflow-x-auto">
            {[
              { id: "overview", label: "Overview" },
              { id: "bookings", label: "Bookings" },
              { id: "profile", label: "Profile" },
              { id: "portfolio", label: "Portfolio" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`px-6 py-4 font-semibold whitespace-nowrap transition-colors ${
                  activeTab === tab.id
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div className="space-y-6">
            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <DollarSign className="w-8 h-8 text-primary" />
                  <span className="text-sm text-muted-foreground">This Month</span>
                </div>
                <p className="text-2xl font-bold mb-1">$3,500</p>
                <p className="text-sm text-muted-foreground">Revenue</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <Calendar className="w-8 h-8 text-primary" />
                  <span className="text-sm text-muted-foreground">Active</span>
                </div>
                <p className="text-2xl font-bold mb-1">8</p>
                <p className="text-sm text-muted-foreground">Bookings</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <Users className="w-8 h-8 text-primary" />
                  <span className="text-sm text-muted-foreground">Total</span>
                </div>
                <p className="text-2xl font-bold mb-1">127</p>
                <p className="text-sm text-muted-foreground">Customers</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6">
                <div className="flex items-center justify-between mb-3">
                  <Star className="w-8 h-8 text-accent" />
                  <span className="text-sm text-muted-foreground">Average</span>
                </div>
                <p className="text-2xl font-bold mb-1">4.9</p>
                <p className="text-sm text-muted-foreground">Rating</p>
              </div>
            </div>

            {/* Recent Bookings */}
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-xl font-bold mb-4">Recent Bookings</h2>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Guest</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Service</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MOCK_BOOKINGS.map((booking) => (
                      <tr key={booking.id} className="border-b border-border last:border-0">
                        <td className="py-3 px-4">{booking.guestName}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{booking.service}</td>
                        <td className="py-3 px-4 text-sm text-muted-foreground">{booking.date}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                              booking.status === "confirmed"
                                ? "bg-primary/10 text-primary"
                                : "bg-secondary/30 text-secondary-foreground"
                            }`}
                          >
                            {booking.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Bookings Tab */}
        {activeTab === "bookings" && (
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="text-xl font-bold mb-6">All Bookings</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">ID</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Guest</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Service</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Date</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Guests</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Amount</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Status</th>
                    <th className="text-left py-3 px-4 text-sm font-semibold text-muted-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {MOCK_BOOKINGS.map((booking) => (
                    <tr key={booking.id} className="border-b border-border last:border-0">
                      <td className="py-3 px-4 text-sm">#{booking.id}</td>
                      <td className="py-3 px-4">{booking.guestName}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{booking.service}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{booking.date}</td>
                      <td className="py-3 px-4 text-sm text-muted-foreground">{booking.guests}</td>
                      <td className="py-3 px-4 font-semibold">${booking.amount}</td>
                      <td className="py-3 px-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                            booking.status === "confirmed"
                              ? "bg-primary/10 text-primary"
                              : "bg-secondary/30 text-secondary-foreground"
                          }`}
                        >
                          {booking.status}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <button className="text-primary hover:underline text-sm">View</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Profile Tab */}
        {activeTab === "profile" && (
          <div className="space-y-6">
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Profile Information</h2>
                <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition-colors">
                  <Edit2 className="w-4 h-4" />
                  <span>Edit</span>
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Business Name</label>
                  <input
                    type="text"
                    defaultValue="Serengeti Safari Experts"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Location</label>
                  <input
                    type="text"
                    defaultValue="Serengeti, Tanzania"
                    className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">About</label>
                  <textarea
                    defaultValue="Expert guides with 15+ years experience. Specializing in Big Five photography safaris."
                    className="w-full px-4 py-2 border border-border rounded-lg bg-input-background resize-none"
                    rows={4}
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Years of Experience</label>
                    <input
                      type="number"
                      defaultValue="15"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">Languages</label>
                    <input
                      type="text"
                      defaultValue="English, Swahili, German"
                      className="w-full px-4 py-2 border border-border rounded-lg bg-input-background"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Services */}
            <div className="bg-card border border-border rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold">Services & Packages</h2>
                <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                  <Plus className="w-4 h-4" />
                  <span>Add Service</span>
                </button>
              </div>
              <div className="space-y-4">
                <div className="border border-border rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-semibold">Full Day Big Five Safari</h3>
                    <button className="text-primary hover:underline text-sm">Edit</button>
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">
                    Complete game drive experience with lunch included
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="text-primary font-semibold">$250/person</span>
                    <span className="text-muted-foreground">8 hours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Portfolio Tab */}
        {activeTab === "portfolio" && (
          <div className="bg-card border border-border rounded-xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">Portfolio Gallery</h2>
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                <Upload className="w-4 h-4" />
                <span>Upload Images</span>
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="aspect-square bg-muted rounded-lg flex items-center justify-center border-2 border-dashed border-border hover:border-primary transition-colors cursor-pointer">
                  <div className="text-center">
                    <Upload className="w-8 h-8 text-muted-foreground mx-auto mb-2" />
                    <p className="text-sm text-muted-foreground">Upload Image</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              Upload high-quality images showcasing your services. Minimum 3 images required.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}