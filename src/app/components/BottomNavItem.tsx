import { LucideIcon } from "lucide-react";

interface BottomNavItemProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function BottomNavItem({ 
  icon: Icon, 
  label, 
  active = false, 
  onClick 
}: BottomNavItemProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex flex-col items-center justify-center gap-1 flex-1 py-2
        transition-colors
        ${active ? "text-blue-500" : "text-gray-500 hover:text-gray-700"}
      `}
    >
      <Icon className="w-6 h-6" />
      <span className="text-xs">{label}</span>
    </button>
  );
}
