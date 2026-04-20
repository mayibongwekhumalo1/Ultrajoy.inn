import { useState, useEffect } from "react";
import { useSearchParams } from "react-router";
import { ProviderCard } from "../components/ProviderCard";
import { SearchBar } from "../components/SearchBar";
import { Filter, SlidersHorizontal, X, MapPin, Calendar, Tag } from "lucide-react";

const ALL_PROVIDERS = [
  {
    id: "1",
    name: "Serengeti Safari Experts",
    image: "https://images.unsplash.com/photo-1535757596010-06fbdd41fd42?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzYWZhcmklMjB0b3VyJTIwZ3VpZGUlMjB3aWxkbGlmZXxlbnwxfHx8fDE3NzYzMzQyNjh8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    reviewCount: 127,
    location: "Serengeti, Tanzania",
    price: 250,
    description: "Expert guides with 15+ years experience. Specializing in Big Five photography safaris.",
    type: "Guide",
  },
  {
    id: "2",
    name: "Maasai Mara Luxury Lodge",
    image: "https://images.unsplash.com/photo-1764977224678-65ab06ea020a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzYWZhcmklMjBsb2RnZSUyMGFjY29tbW9kYXRpb258ZW58MXx8fHwxNzc2MzM0MjY4fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 5.0,
    reviewCount: 89,
    location: "Maasai Mara, Kenya",
    price: 450,
    description: "5-star accommodation with panoramic savanna views. All-inclusive packages available.",
    type: "Lodge",
  },
  {
    id: "3",
    name: "Kruger Wildlife Adventures",
    image: "https://images.unsplash.com/photo-1578935028408-f9413a9c7356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVwaGFudCUyMHNhZmFyaSUyMGFmcmljYXxlbnwxfHx8fDE3NzYzMzQyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.8,
    reviewCount: 156,
    location: "Kruger Park, South Africa",
    price: 320,
    description: "Customized safari experiences with certified naturalists. Small group tours.",
    type: "Guide",
  },
  {
    id: "4",
    name: "Okavango Delta Explorer",
    image: "https://images.unsplash.com/photo-1684109500005-0b17834a8711?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsaW9uJTIwc2FmYXJpJTIwd2lsZGxpZmV8ZW58MXx8fHwxNzc2MzM0MjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.9,
    reviewCount: 73,
    location: "Okavango, Botswana",
    price: 380,
    description: "Unique mokoro canoe safaris through pristine waterways. Bird watching paradise.",
    type: "Package",
  },
  {
    id: "5",
    name: "Savanna Sunrise Camp",
    image: "https://images.unsplash.com/photo-1535940360221-641a69c43bac?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2F2YW5uYSUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NzYzMzQyNjl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.7,
    reviewCount: 92,
    location: "Amboseli, Kenya",
    price: 280,
    description: "Eco-friendly tented camp with stunning Mt. Kilimanjaro views. Authentic safari experience.",
    type: "Lodge",
  },
  {
    id: "6",
    name: "Chobe River Specialists",
    image: "https://images.unsplash.com/photo-1761364622323-833282bb4aef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZnJpY2FuJTIwc2FmYXJpJTIwc3Vuc2V0JTIwbGFuZHNjYXBlfGVufDF8fHx8MTc3NjMyOTAzNHww&ixlib=rb-4.1.0&q=80&w=1080",
    rating: 4.6,
    reviewCount: 64,
    location: "Chobe, Botswana",
    price: 295,
    description: "River safaris and elephant encounters. Sunset boat cruises included.",
    type: "Guide",
  },
];

export function Search() {
  const [searchParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [selectedType, setSelectedType] = useState<string[]>([]);
  const [minRating, setMinRating] = useState(0);
  
  // Get search parameters from URL
  const urlLocation = searchParams.get("location") || "";
  const urlDate = searchParams.get("date") || "";
  const urlType = searchParams.get("type") || "";

  // Set selected type from URL parameter on mount
  useEffect(() => {
    if (urlType) {
      const typeMap: { [key: string]: string } = {
        "guide": "Guide",
        "hotel": "Lodge",
        "package": "Package",
      };
      const mappedType = typeMap[urlType];
      if (mappedType && !selectedType.includes(mappedType)) {
        setSelectedType([mappedType]);
      }
    }
  }, [urlType]);

  const toggleType = (type: string) => {
    setSelectedType((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const filteredProviders = ALL_PROVIDERS.filter((provider) => {
    // Filter by location (if provided)
    if (urlLocation && !provider.location.toLowerCase().includes(urlLocation.toLowerCase())) {
      return false;
    }
    
    // Filter by selected type
    if (selectedType.length > 0 && !selectedType.includes(provider.type)) return false;
    
    // Filter by price range
    if (provider.price < priceRange[0] || provider.price > priceRange[1]) return false;
    
    // Filter by rating
    if (provider.rating < minRating) return false;
    
    return true;
  });

  const hasActiveFilters = urlLocation || urlDate || selectedType.length > 0;

  const clearAllFilters = () => {
    setSelectedType([]);
    setPriceRange([0, 1000]);
    setMinRating(0);
    // Navigate to clear URL params
    window.history.pushState({}, '', '/search');
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Search Bar Section */}
      <div className="bg-gradient-to-b from-primary/5 to-transparent py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SearchBar />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="mb-6 p-4 bg-muted/50 rounded-xl border border-border">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-sm text-muted-foreground">Active Filters:</h3>
              <button
                onClick={clearAllFilters}
                className="text-xs text-primary hover:text-accent transition-colors flex items-center gap-1"
              >
                <X className="w-3 h-3" />
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {urlLocation && (
                <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-sm border border-border">
                  <MapPin className="w-3 h-3 text-primary" />
                  <span>{urlLocation}</span>
                </div>
              )}
              {urlDate && (
                <div className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-sm border border-border">
                  <Calendar className="w-3 h-3 text-primary" />
                  <span>{new Date(urlDate).toLocaleDateString()}</span>
                </div>
              )}
              {selectedType.map((type) => (
                <div key={type} className="inline-flex items-center gap-2 bg-white px-3 py-1.5 rounded-full text-sm border border-border">
                  <Tag className="w-3 h-3 text-primary" />
                  <span>{type}</span>
                  <button onClick={() => toggleType(type)} className="hover:text-destructive">
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold mb-2 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              {urlLocation ? `Safari Experiences in ${urlLocation}` : "Explore Safari Experiences"}
            </h1>
            <p className="text-muted-foreground">{filteredProviders.length} amazing experiences available</p>
          </div>
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 bg-white border border-border rounded-xl hover:shadow-lg transition-all"
          >
            <SlidersHorizontal className="w-5 h-5 text-primary" />
            <span className="font-semibold">Filters</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar - Desktop */}
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="bg-white border border-border rounded-2xl p-6 shadow-lg">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Filter className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold">Filters</h3>
                </div>

                {/* Service Type */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Service Type</h4>
                  <div className="space-y-2">
                    {["Guide", "Lodge", "Package"].map((type) => (
                      <label key={type} className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-muted/50 transition-colors">
                        <input
                          type="checkbox"
                          checked={selectedType.includes(type)}
                          onChange={() => toggleType(type)}
                          className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                        />
                        <span className="text-sm font-medium">{type}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Price Range</h4>
                  <div className="space-y-4">
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="50"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                      className="w-full accent-primary"
                    />
                    <div className="flex items-center justify-between">
                      <span className="px-3 py-1 bg-muted rounded-lg text-sm font-semibold">${priceRange[0]}</span>
                      <span className="px-3 py-1 bg-primary text-primary-foreground rounded-lg text-sm font-semibold">${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Rating */}
                <div className="mb-6">
                  <h4 className="font-semibold mb-3">Minimum Rating</h4>
                  <div className="space-y-2">
                    {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                      <label key={rating} className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-muted/50 transition-colors">
                        <input
                          type="radio"
                          name="rating"
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                          className="w-5 h-5 border-border text-primary focus:ring-primary"
                        />
                        <span className="text-sm font-medium">{rating}+ ⭐</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSelectedType([]);
                    setPriceRange([0, 1000]);
                    setMinRating(0);
                  }}
                  className="w-full px-4 py-3 border-2 border-primary text-primary rounded-xl hover:bg-primary hover:text-white transition-all font-semibold"
                >
                  Clear All Filters
                </button>
              </div>
            </div>
          </aside>

          {/* Filters Sidebar - Mobile */}
          {filtersOpen && (
            <div className="lg:hidden fixed inset-0 z-50 bg-black/50 animate-in fade-in" onClick={() => setFiltersOpen(false)}>
              <div
                className="absolute right-0 top-0 bottom-0 w-full max-w-sm bg-background overflow-y-auto shadow-2xl animate-in slide-in-from-right"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="p-6">
                  <div className="flex items-center justify-between mb-6 pb-4 border-b border-border">
                    <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                        <Filter className="w-5 h-5 text-primary" />
                      </div>
                      <h3 className="text-lg font-bold">Filters</h3>
                    </div>
                    <button 
                      onClick={() => setFiltersOpen(false)}
                      className="p-2 hover:bg-muted rounded-lg transition-colors"
                    >
                      <X className="w-6 h-6" />
                    </button>
                  </div>

                  {/* Service Type */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-base">Service Type</h4>
                    <div className="space-y-2">
                      {["Guide", "Lodge", "Package"].map((type) => (
                        <label key={type} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-primary/20">
                          <input
                            type="checkbox"
                            checked={selectedType.includes(type)}
                            onChange={() => toggleType(type)}
                            className="w-5 h-5 rounded border-border text-primary focus:ring-primary"
                          />
                          <span className="text-base font-medium flex-1">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-base">Price Range</h4>
                    <div className="space-y-4">
                      <input
                        type="range"
                        min="0"
                        max="1000"
                        step="50"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                        className="w-full accent-primary h-2"
                      />
                      <div className="flex items-center justify-between">
                        <span className="px-4 py-2 bg-muted rounded-lg text-sm font-semibold">${priceRange[0]}</span>
                        <span className="px-4 py-2 bg-primary text-primary-foreground rounded-lg text-sm font-semibold">${priceRange[1]}</span>
                      </div>
                    </div>
                  </div>

                  {/* Rating */}
                  <div className="mb-6">
                    <h4 className="font-semibold mb-3 text-base">Minimum Rating</h4>
                    <div className="space-y-2">
                      {[4.5, 4.0, 3.5, 3.0].map((rating) => (
                        <label key={rating} className="flex items-center gap-3 cursor-pointer p-3 rounded-lg hover:bg-muted/50 transition-colors border border-transparent hover:border-primary/20">
                          <input
                            type="radio"
                            name="rating"
                            checked={minRating === rating}
                            onChange={() => setMinRating(rating)}
                            className="w-5 h-5 border-border text-primary focus:ring-primary"
                          />
                          <span className="text-base font-medium flex-1">{rating}+ ⭐</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="sticky bottom-0 bg-background pt-4 pb-2 border-t border-border space-y-3">
                    <button
                      onClick={() => {
                        setSelectedType([]);
                        setPriceRange([0, 1000]);
                        setMinRating(0);
                      }}
                      className="w-full px-4 py-3 border-2 border-border text-foreground rounded-xl hover:bg-muted transition-all font-semibold min-h-[48px]"
                    >
                      Clear Filters
                    </button>
                    <button
                      onClick={() => setFiltersOpen(false)}
                      className="w-full px-4 py-3 bg-primary text-white rounded-xl hover:bg-accent transition-all font-semibold min-h-[48px]"
                    >
                      Show {filteredProviders.length} Results
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Results Grid */}
          <main className="lg:col-span-3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProviders.map((provider) => (
                <ProviderCard key={provider.id} {...provider} />
              ))}
            </div>

            {filteredProviders.length === 0 && (
              <div className="text-center py-16">
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center">
                  <Filter className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-bold mb-2">No results found</h3>
                <p className="text-muted-foreground mb-6">
                  Try adjusting your filters or search criteria
                </p>
                <button
                  onClick={clearAllFilters}
                  className="px-6 py-3 bg-primary text-white rounded-xl hover:bg-accent transition-colors font-semibold min-h-[48px]"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}