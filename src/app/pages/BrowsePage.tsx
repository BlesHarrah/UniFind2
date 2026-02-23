import { useState } from "react";
import { useNavigate, useSearchParams } from "react-router";
import { Search, SlidersHorizontal, Smartphone, Backpack, BookOpen, CreditCard } from "lucide-react";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { FilterChip } from "../components/FilterChip";
import { allItems } from "../data/mockData";
import { Badge } from "../components/ui/badge";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

const categories = [
  { icon: Smartphone, label: "Electronics" },
  { icon: Backpack, label: "Bags" },
  { icon: BookOpen, label: "Books" },
  { icon: CreditCard, label: "ID Cards" },
];

export function BrowsePage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    categoryParam || null
  );
  const [selectedStatus, setSelectedStatus] = useState<"all" | "lost" | "found">("all");

  const filteredItems = allItems.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = !selectedCategory || 
                           item.category.toLowerCase() === selectedCategory.toLowerCase();
    
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
    
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold">Browse Items</h1>
        <p className="text-sm text-blue-100 mt-1">Search lost and found items</p>
      </header>

      {/* Search and Filters */}
      <div className="p-4 space-y-4 bg-white border-b">
        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search items..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-2">
          <Button
            variant={selectedStatus === "all" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedStatus("all")}
          >
            All
          </Button>
          <Button
            variant={selectedStatus === "lost" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedStatus("lost")}
          >
            Lost
          </Button>
          <Button
            variant={selectedStatus === "found" ? "default" : "outline"}
            size="sm"
            onClick={() => setSelectedStatus("found")}
          >
            Found
          </Button>
        </div>

        {/* Category Filters */}
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
          <FilterChip
            icon={SlidersHorizontal}
            label="All Categories"
            active={!selectedCategory}
            onClick={() => setSelectedCategory(null)}
          />
          {categories.map((category) => (
            <FilterChip
              key={category.label}
              icon={category.icon}
              label={category.label}
              active={selectedCategory?.toLowerCase() === category.label.toLowerCase()}
              onClick={() => setSelectedCategory(
                selectedCategory?.toLowerCase() === category.label.toLowerCase() 
                  ? null 
                  : category.label
              )}
            />
          ))}
        </div>
      </div>

      {/* Results */}
      <main className="p-4">
        <p className="text-sm text-gray-600 mb-4">
          {filteredItems.length} {filteredItems.length === 1 ? "item" : "items"} found
        </p>
        
        <div className="grid grid-cols-1 gap-4">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => navigate(`/item/${item.id}`)}
            >
              <div className="flex gap-4">
                <div className="relative w-32 h-32 flex-shrink-0 bg-gray-100">
                  <ImageWithFallback
                    src={item.imageUrl}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                  <Badge
                    className={`absolute top-2 right-2 ${
                      item.status === "lost"
                        ? "bg-red-500 hover:bg-red-600"
                        : "bg-green-500 hover:bg-green-600"
                    }`}
                  >
                    {item.status === "lost" ? "Lost" : "Found"}
                  </Badge>
                </div>
                <div className="flex-1 p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.category}</p>
                  <p className="text-xs text-gray-600 mb-1">{item.location}</p>
                  <p className="text-xs text-gray-500">{item.date}</p>
                </div>
              </div>
            </div>
          ))}
          
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-500">No items found</p>
              <p className="text-sm text-gray-400 mt-1">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
