import { MapPin, Calendar } from "lucide-react";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface ItemCardProps {
  id: string;
  title: string;
  category: string;
  location: string;
  date: string;
  imageUrl: string;
  status: "lost" | "found";
  onClick?: () => void;
}

export function ItemCard({ 
  title, 
  category, 
  location, 
  date, 
  imageUrl, 
  status,
  onClick 
}: ItemCardProps) {
  return (
    <div 
      className="flex-shrink-0 w-64 bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="relative h-40 bg-gray-100">
        <ImageWithFallback 
          src={imageUrl} 
          alt={title}
          className="w-full h-full object-cover"
        />
        <Badge 
          className={`absolute top-2 right-2 ${
            status === "lost" 
              ? "bg-red-500 hover:bg-red-600" 
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {status === "lost" ? "Lost" : "Found"}
        </Badge>
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 mb-2 line-clamp-1">{title}</h3>
        <p className="text-sm text-gray-500 mb-3">{category}</p>
        <div className="flex items-center gap-2 text-xs text-gray-600 mb-2">
          <MapPin className="w-3 h-3" />
          <span className="line-clamp-1">{location}</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-600">
          <Calendar className="w-3 h-3" />
          <span>{date}</span>
        </div>
      </div>
    </div>
  );
}