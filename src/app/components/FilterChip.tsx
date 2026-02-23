import { LucideIcon } from "lucide-react";

interface FilterChipProps {
  icon: LucideIcon;
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function FilterChip({
  icon: Icon,
  label,
  active = false,
  onClick,
}: FilterChipProps) {
  return (
    <button
      onClick={onClick}
      className={`
        flex items-center justify-center gap-2 px-4 py-3 rounded-full text-sm font-medium
        transition-colors w-full
        ${
          active
            ? "bg-blue-500 text-white"
            : "bg-gray-100 text-gray-700 hover:bg-gray-200"
        }
      `}
    >
      <Icon className="w-4 h-4" />
      <span>{label}</span>
    </button>
  );
}