import { useState } from "react";
import { useNavigate } from "react-router";
import { MapPin, Calendar, Search } from "lucide-react";

export function SearchBar() {
  const navigate = useNavigate();
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [serviceType, setServiceType] = useState("");

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/search?location=${location}&date=${date}&type=${serviceType}`);
  };

  return (
    <form
      onSubmit={handleSearch}
      className="bg-white rounded-2xl shadow-xl p-3 md:p-4 grid grid-cols-1 md:grid-cols-4 gap-3 border border-border"
    >
      {/* Location */}
      <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-muted/50 hover:bg-muted transition-colors">
        <MapPin className="w-5 h-5 text-primary flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <label className="block text-xs font-semibold text-muted-foreground mb-1">Location</label>
          <input
            type="text"
            placeholder="Where to?"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm font-medium"
          />
        </div>
      </div>

      {/* Date */}
      <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-muted/50 hover:bg-muted transition-colors">
        <Calendar className="w-5 h-5 text-primary flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <label className="block text-xs font-semibold text-muted-foreground mb-1">Date</label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm font-medium"
          />
        </div>
      </div>

      {/* Service Type */}
      <div className="flex items-center gap-3 rounded-xl px-4 py-3 bg-muted/50 hover:bg-muted transition-colors">
        <Search className="w-5 h-5 text-primary flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <label className="block text-xs font-semibold text-muted-foreground mb-1">Service Type</label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full bg-transparent border-none outline-none text-sm font-medium"
          >
            <option value="">All Services</option>
            <option value="guide">Safari Guides</option>
            <option value="hotel">Accommodations</option>
            <option value="package">Tour Packages</option>
          </select>
        </div>
      </div>

      {/* Search Button */}
      <button
        type="submit"
        className="bg-gradient-to-r from-primary to-accent text-white rounded-xl px-6 py-3 hover:shadow-lg hover:scale-105 transition-all flex items-center justify-center gap-2 font-semibold"
      >
        <Search className="w-5 h-5" />
        <span>Search</span>
      </button>
    </form>
  );
}