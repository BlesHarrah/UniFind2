import { useNavigate, useParams } from "react-router";
import { ArrowLeft, MapPin, Calendar, MessageSquare, Phone, AlertCircle } from "lucide-react";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { getItemById } from "../data/mockData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function ItemDetailPage() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const item = id ? getItemById(id) : null;

  if (!item) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4">
        <AlertCircle className="w-16 h-16 text-gray-400 mb-4" />
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Item Not Found</h2>
        <p className="text-gray-600 mb-4">The item you're looking for doesn't exist.</p>
        <Button onClick={() => navigate("/")}>Go Home</Button>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="hover:bg-blue-700 rounded-full p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <h1 className="text-xl font-bold">Item Details</h1>
      </header>

      {/* Item Image */}
      <div className="relative h-80 bg-gray-100">
        <ImageWithFallback
          src={item.imageUrl}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        <Badge
          className={`absolute top-4 right-4 text-base px-4 py-2 ${
            item.status === "lost"
              ? "bg-red-500 hover:bg-red-600"
              : "bg-green-500 hover:bg-green-600"
          }`}
        >
          {item.status === "lost" ? "Lost Item" : "Found Item"}
        </Badge>
      </div>

      {/* Item Details */}
      <main className="p-4 space-y-6">
        {/* Title and Category */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">{item.title}</h2>
          <p className="text-lg text-gray-600">{item.category}</p>
        </div>

        {/* Location and Date */}
        <div className="space-y-3">
          <div className="flex items-start gap-3">
            <MapPin className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-900">Location</p>
              <p className="text-sm text-gray-600">{item.location}</p>
            </div>
          </div>
          
          <div className="flex items-start gap-3">
            <Calendar className="w-5 h-5 text-blue-600 mt-1 flex-shrink-0" />
            <div>
              <p className="text-sm font-medium text-gray-900">Date</p>
              <p className="text-sm text-gray-600">{item.date}</p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="bg-gray-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-2">Description</h3>
          <p className="text-sm text-gray-600 leading-relaxed">
            {item.status === "lost" 
              ? `This ${item.title.toLowerCase()} was lost at ${item.location}. If you have any information about this item, please contact the owner.`
              : `This ${item.title.toLowerCase()} was found at ${item.location}. If this belongs to you, please get in touch to arrange collection.`
            }
          </p>
        </div>

        {/* Posted By */}
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Posted By</h3>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
              JD
            </div>
            <div>
              <p className="font-medium text-gray-900">John Doe</p>
              <p className="text-sm text-gray-600">UNIMA Student</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <Button 
            className="w-full" 
            size="lg"
            onClick={() => navigate("/messages")}
          >
            <MessageSquare className="w-5 h-5 mr-2" />
            Send Message
          </Button>
          <Button 
            variant="outline" 
            className="w-full" 
            size="lg"
          >
            <Phone className="w-5 h-5 mr-2" />
            Contact Poster
          </Button>
        </div>

        {/* Safety Notice */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
          <div className="flex gap-3">
            <AlertCircle className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-medium text-yellow-900 mb-1">Safety Tips</h4>
              <p className="text-sm text-yellow-800">
                Always meet in public places on campus. Verify ownership before handing over items.
              </p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
