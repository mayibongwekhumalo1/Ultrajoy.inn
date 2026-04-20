import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { Star, MapPin, Award, Users, Calendar, Check } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const PROVIDER_DATA = {
  "1": {
    name: "Serengeti Safari Experts",
    type: "Safari Guide Service",
    location: "Serengeti, Tanzania",
    rating: 4.9,
    reviewCount: 127,
    heroImage: "https://images.unsplash.com/photo-1535757596010-06fbdd41fd42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB0b3VyJTIwZ3VpZGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzYzMzQyNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    about: "With over 15 years of experience guiding safaris through the Serengeti, our team of expert naturalists brings the African wilderness to life. We specialize in Big Five photography expeditions and intimate wildlife encounters.",
    experience: 15,
    languages: ["English", "Swahili", "German"],
    certifications: ["Certified Safari Guide", "Wildlife Photography Expert", "First Aid Certified"],
    portfolio: [
      "https://images.unsplash.com/photo-1774281701720-fa161a58157a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjBqZWVwJTIwdG91ciUyMHZlaGljbGV8ZW58MXx8fHwxNzc2MzM0NDMxfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1578935028408-f9413a9c7356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVwaGFudCUyMHNhZmFyaSUyMGFmcmljYXxlbnwxfHx8fDE3NzYzMzQyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "https://images.unsplash.com/photo-1613109303734-9a4aa209cd35?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaXJhZmZlcyUyMHdpbGRsaWZlJTIwYWZyaWNhfGVufDF8fHx8MTc3NjMzNDQzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    ],
    services: [
      {
        id: "s1",
        title: "Full Day Big Five Safari",
        description: "Complete game drive experience with lunch and refreshments included",
        price: 250,
        duration: "8 hours",
      },
      {
        id: "s2",
        title: "Photography Safari Package",
        description: "Specialized tour for wildlife photography enthusiasts with professional guidance",
        price: 350,
        duration: "Full day",
      },
      {
        id: "s3",
        title: "Multi-Day Safari Adventure",
        description: "3-day comprehensive safari with camping and all meals included",
        price: 800,
        duration: "3 days",
      },
    ],
    reviews: [
      {
        id: "r1",
        name: "Sarah Johnson",
        rating: 5,
        date: "March 2026",
        comment: "Absolutely incredible experience! Our guide was knowledgeable and helped us spot all of the Big Five. Highly recommend!",
      },
      {
        id: "r2",
        name: "Michael Chen",
        rating: 5,
        date: "February 2026",
        comment: "Best safari experience ever. The guides knew exactly where to find the animals and made the trip unforgettable.",
      },
      {
        id: "r3",
        name: "Emma Williams",
        rating: 4,
        date: "January 2026",
        comment: "Great tour with professional guides. Saw lions, elephants, and so much more. Would definitely book again!",
      },
    ],
  },
};

export function ProviderProfile() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [guests, setGuests] = useState(2);

  const provider = PROVIDER_DATA[id as keyof typeof PROVIDER_DATA];

  if (!provider) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
        <h1 className="text-2xl font-bold mb-4">Provider not found</h1>
        <button
          onClick={() => navigate("/search")}
          className="px-6 py-2 bg-primary text-primary-foreground rounded-lg"
        >
          Back to Search
        </button>
      </div>
    );
  }

  const selectedServiceData = provider.services.find((s) => s.id === selectedService);
  const totalPrice = selectedServiceData ? selectedServiceData.price * guests : 0;

  const handleBooking = () => {
    if (!selectedService || !selectedDate) {
      alert("Please select a service and date");
      return;
    }
    navigate(`/booking/${id}?service=${selectedService}&date=${selectedDate}&guests=${guests}`);
  };

  return (
    <div className="min-h-screen bg-white pb-24 lg:pb-0">
      {/* Hero Section */}
      <div className="relative h-64 sm:h-80 md:h-96 overflow-hidden">
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 md:p-8 text-white">
          <div className="max-w-7xl mx-auto">
            <div className="inline-block bg-secondary text-secondary-foreground px-3 py-1 rounded-full text-xs sm:text-sm mb-3">
              {provider.type}
            </div>
            <h1 className="text-2xl sm:text-3xl md:text-5xl font-bold mb-2">{provider.name}</h1>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-1">
                <Star className="w-4 sm:w-5 h-4 sm:h-5 fill-accent text-accent" />
                <span className="font-semibold text-sm sm:text-base">{provider.rating}</span>
                <span className="text-white/80 text-xs sm:text-sm">({provider.reviewCount} reviews)</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="w-4 sm:w-5 h-4 sm:h-5" />
                <span className="text-sm sm:text-base">{provider.location}</span>
              </div>
            </div>
          </div>
        </div>
        <ImageWithFallback
          src={provider.heroImage}
          alt={provider.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6 sm:space-y-8">
            {/* About */}
            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4">About</h2>
              <p className="text-muted-foreground leading-relaxed mb-6">{provider.about}</p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Award className="w-7 sm:w-8 h-7 sm:h-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Experience</p>
                    <p className="font-semibold">{provider.experience} years</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="w-7 sm:w-8 h-7 sm:h-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Languages</p>
                    <p className="font-semibold">{provider.languages.join(", ")}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Check className="w-8 h-8 text-primary" />
                  <div>
                    <p className="text-sm text-muted-foreground">Certified</p>
                    <p className="font-semibold">Licensed Guide</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Portfolio */}
            <section className="bg-card border border-border rounded-xl p-6">
              <h2 className="text-2xl font-bold mb-4">Portfolio</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {provider.portfolio.map((image, index) => (
                  <div key={index} className="relative h-48 rounded-lg overflow-hidden">
                    <ImageWithFallback
                      src={image}
                      alt={`Portfolio ${index + 1}`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                ))}
              </div>
            </section>

            {/* Services */}
            <section className="bg-card border border-border rounded-xl p-5 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Available Services</h2>
              <div className="space-y-4">
                {provider.services.map((service) => (
                  <div key={service.id} className="border border-border rounded-lg p-4 hover:border-primary transition-colors">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{service.title}</h3>
                      <div className="text-right">
                        <p className="text-xl font-bold text-primary">${service.price}</p>
                        <p className="text-xs text-muted-foreground">per person</p>
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{service.description}</p>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span className="text-muted-foreground">{service.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Reviews */}
            <section className="bg-card border border-border rounded-xl p-5 sm:p-6">
              <h2 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6">Reviews</h2>
              <div className="space-y-4">
                {provider.reviews.map((review) => (
                  <div key={review.id} className="border-b border-border pb-4 last:border-0">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <span className="font-semibold text-primary">{review.name[0]}</span>
                        </div>
                        <div>
                          <p className="font-semibold">{review.name}</p>
                          <p className="text-xs text-muted-foreground">{review.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: review.rating }).map((_, i) => (
                          <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-muted-foreground">{review.comment}</p>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Booking Sidebar - Desktop */}
          <div className="hidden lg:block lg:col-span-1">
            <div className="sticky top-24">
              <div className="bg-card border border-border rounded-xl p-6 shadow-lg">
                <h3 className="text-xl font-bold mb-4">Book This Experience</h3>

                {/* Service Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Select Package</label>
                  <select
                    value={selectedService}
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-input-background text-base"
                  >
                    <option value="">Choose a package</option>
                    {provider.services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title} - ${service.price}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date Selection */}
                <div className="mb-4">
                  <label className="block text-sm font-semibold mb-2">Select Date</label>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full px-4 py-3 border border-border rounded-lg bg-input-background text-base"
                  />
                </div>

                {/* Guests */}
                <div className="mb-6">
                  <label className="block text-sm font-semibold mb-2">Number of Guests</label>
                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => setGuests(Math.max(1, guests - 1))}
                      className="w-12 h-12 rounded-lg border border-border hover:bg-muted transition-colors text-lg font-semibold"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-semibold text-lg">{guests}</span>
                    <button
                      onClick={() => setGuests(guests + 1)}
                      className="w-12 h-12 rounded-lg border border-border hover:bg-muted transition-colors text-lg font-semibold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Price Display */}
                {selectedServiceData && (
                  <div className="bg-muted rounded-lg p-4 mb-6">
                    <div className="flex justify-between mb-2">
                      <span className="text-sm text-muted-foreground">
                        ${selectedServiceData.price} × {guests} {guests === 1 ? "guest" : "guests"}
                      </span>
                      <span className="font-semibold">${totalPrice}</span>
                    </div>
                    <div className="border-t border-border pt-2 flex justify-between">
                      <span className="font-semibold">Total</span>
                      <span className="text-xl font-bold text-primary">${totalPrice}</span>
                    </div>
                  </div>
                )}

                {/* Book Button */}
                <button
                  onClick={handleBooking}
                  className="w-full bg-accent text-accent-foreground rounded-lg py-4 hover:bg-accent/90 transition-colors font-semibold text-base min-h-[48px]"
                >
                  Book Now
                </button>

                <p className="text-xs text-center text-muted-foreground mt-4">
                  You won't be charged yet
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Booking Bottom Bar - Enhanced */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t-2 border-border p-4 shadow-2xl z-50">
        <div className="flex items-center justify-between gap-4 max-w-7xl mx-auto">
          <div className="flex-shrink-0">
            {selectedServiceData ? (
              <>
                <p className="text-xs text-muted-foreground">Total Price</p>
                <p className="text-2xl font-bold text-primary">${totalPrice}</p>
              </>
            ) : (
              <p className="text-sm text-muted-foreground">Select a package</p>
            )}
          </div>
          <button
            onClick={handleBooking}
            disabled={!selectedService || !selectedDate}
            className="flex-1 bg-accent text-accent-foreground rounded-xl py-4 px-6 hover:bg-accent/90 active:scale-95 transition-all font-bold text-base min-h-[52px] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Book Now
          </button>
        </div>
      </div>
    </div>
  );
}