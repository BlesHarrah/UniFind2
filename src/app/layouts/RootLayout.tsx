import { ReactNode } from "react";
import { Outlet } from "react-router";
import { BottomNav } from "../components/BottomNav";
import { InstallPrompt } from "../components/InstallPrompt";

export function RootLayout({ children }: { children?: ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-50 pb-20 max-w-md mx-auto">
      {children || <Outlet />}
      <InstallPrompt />
      <BottomNav />
    </div>
  );
}