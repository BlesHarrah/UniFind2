import { LucideIcon } from "lucide-react";
import { Button } from "./ui/button";

interface QuickActionButtonProps {
  icon: LucideIcon;
  label: string;
  variant?: "default" | "outline";
  onClick?: () => void;
}

export function QuickActionButton({ 
  icon: Icon, 
  label, 
  variant = "default",
  onClick 
}: QuickActionButtonProps) {
  return (
    <Button 
      variant={variant} 
      className="flex-1 h-24 flex flex-col gap-2"
      onClick={onClick}
    >
      <Icon className="w-6 h-6" />
      <span className="text-sm">{label}</span>
    </Button>
  );
}
