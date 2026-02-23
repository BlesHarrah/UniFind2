import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { ArrowLeft, Upload, MapPin } from "lucide-react";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Label } from "../components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";

const categories = ["Electronics", "Bags", "Books", "ID Cards", "Clothing", "Accessories", "Other"];

export function PostPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const typeParam = searchParams.get("type");
  
  const [itemType, setItemType] = useState<"lost" | "found">(
    typeParam === "found" ? "found" : "lost"
  );
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would submit to a backend
    alert(`${itemType === "lost" ? "Lost" : "Found"} item posted successfully!`);
    navigate("/");
  };

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="hover:bg-blue-700 rounded-full p-1">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div>
          <h1 className="text-xl font-bold">Post an Item</h1>
          <p className="text-sm text-blue-100">Help reunite lost items</p>
        </div>
      </header>

      {/* Form */}
      <main className="p-4">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Item Type Toggle */}
          <div>
            <Label>Item Status</Label>
            <div className="flex gap-3 mt-2">
              <Button
                type="button"
                variant={itemType === "lost" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setItemType("lost")}
              >
                I Lost This
              </Button>
              <Button
                type="button"
                variant={itemType === "found" ? "default" : "outline"}
                className="flex-1"
                onClick={() => setItemType("found")}
              >
                I Found This
              </Button>
            </div>
          </div>

          {/* Image Upload */}
          <div>
            <Label htmlFor="image">Item Photo</Label>
            <div className="mt-2 border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer">
              <Upload className="w-10 h-10 text-gray-400 mx-auto mb-2" />
              <p className="text-sm text-gray-600">Click to upload image</p>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG up to 10MB</p>
            </div>
          </div>

          {/* Title */}
          <div>
            <Label htmlFor="title">Item Name *</Label>
            <Input
              id="title"
              type="text"
              placeholder="e.g., iPhone 14 Pro"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="mt-2"
            />
          </div>

          {/* Category */}
          <div>
            <Label htmlFor="category">Category *</Label>
            <Select value={category} onValueChange={setCategory} required>
              <SelectTrigger className="mt-2">
                <SelectValue placeholder="Select a category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat} value={cat}>
                    {cat}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Location */}
          <div>
            <Label htmlFor="location">Location *</Label>
            <div className="relative mt-2">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                id="location"
                type="text"
                placeholder="Where was it lost/found?"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
                className="pl-10"
              />
            </div>
          </div>

          {/* Date */}
          <div>
            <Label htmlFor="date">Date *</Label>
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="mt-2"
            />
          </div>

          {/* Description */}
          <div>
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Add any additional details that might help identify the item..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={4}
              className="mt-2"
            />
          </div>

          {/* Submit Button */}
          <Button type="submit" className="w-full" size="lg">
            Post {itemType === "lost" ? "Lost" : "Found"} Item
          </Button>
        </form>
      </main>
    </>
  );
}
