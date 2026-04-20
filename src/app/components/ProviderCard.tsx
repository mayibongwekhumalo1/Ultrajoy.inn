import { Star, MapPin, ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProviderCardProps {
  id: string;
  name: string;
  image: string;
  rating: number;
  reviewCount: number;
  location: string;
  price: number;
  description: string;
  type: string;
}

export function ProviderCard({
  id,
  name,
  image,
  rating,
  reviewCount,
  location,
  price,
  description,
  type,
}: ProviderCardProps) {
  return (
    <Link to={`/provider/${id}`} className="group block">
      <div className="bg-card rounded-2xl overflow-hidden border border-border hover:shadow-2xl hover:border-primary/20 transition-all duration-300">
        <div className="relative h-48 md:h-64 overflow-hidden">
          <ImageWithFallback
            src={image}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-foreground px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
            {type}
          </div>
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 text-white mb-2">
              <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold">{rating}</span>
              </div>
              <span className="text-xs text-white/80">({reviewCount} reviews)</span>
            </div>
          </div>
        </div>
        <div className="p-5">
          <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
            <MapPin className="w-4 h-4 text-primary" />
            <span>{location}</span>
          </div>
          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{description}</p>
          <div className="flex items-center justify-between pt-4 border-t border-border">
            <div>
              <span className="text-sm text-muted-foreground">From </span>
              <span className="text-2xl font-bold text-primary">${price}</span>
              <span className="text-sm text-muted-foreground">/day</span>
            </div>
            <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
              <span className="text-sm">View</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}