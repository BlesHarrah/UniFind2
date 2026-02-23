import { useNavigate } from "react-router";
import { 
  AlertCircle, 
  CheckCircle, 
  Smartphone, 
  Backpack, 
  BookOpen, 
  CreditCard,
} from "lucide-react";
import { QuickActionButton } from "../components/QuickActionButton";
import { ItemCard } from "../components/ItemCard";
import { FilterChip } from "../components/FilterChip";
import { getLostItems, getFoundItems } from "../data/mockData";

const filters = [
  { icon: Smartphone, label: "Electronics" },
  { icon: Backpack, label: "Bags" },
  { icon: BookOpen, label: "Books" },
  { icon: CreditCard, label: "ID Cards" },
];

export function HomePage() {
  const navigate = useNavigate();
  const lostItems = getLostItems();
  const foundItems = getFoundItems();

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold">UniFind</h1>
        <p className="text-sm text-blue-100 mt-1">UNIMA Lost & Found</p>
      </header>

      {/* Main Content */}
      <main className="p-4 space-y-6">
        {/* Quick Actions */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Quick Actions</h2>
          <div className="flex gap-3">
            <QuickActionButton 
              icon={AlertCircle} 
              label="I Lost Something" 
              variant="default"
              onClick={() => navigate("/post?type=lost")}
            />
            <QuickActionButton 
              icon={CheckCircle} 
              label="I Found Something" 
              variant="outline"
              onClick={() => navigate("/post?type=found")}
            />
          </div>
        </section>

        {/* Latest Lost Items */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Latest Lost Items</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {lostItems.map((item) => (
              <ItemCard 
                key={item.id} 
                {...item} 
                onClick={() => navigate(`/item/${item.id}`)}
              />
            ))}
          </div>
        </section>

        {/* Latest Found Items */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Latest Found Items</h2>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {foundItems.map((item) => (
              <ItemCard 
                key={item.id} 
                {...item} 
                onClick={() => navigate(`/item/${item.id}`)}
              />
            ))}
          </div>
        </section>

        {/* Quick Filters */}
        <section>
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Quick Filters</h2>
          <div className="grid grid-cols-2 gap-3">
            {filters.map((filter) => (
              <FilterChip
                key={filter.label}
                icon={filter.icon}
                label={filter.label}
                onClick={() => navigate(`/browse?category=${filter.label.toLowerCase()}`)}
              />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}