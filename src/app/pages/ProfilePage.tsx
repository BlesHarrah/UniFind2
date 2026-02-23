import { useNavigate } from "react-router";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Settings, 
  Bell, 
  Shield, 
  LogOut,
  ChevronRight,
  Edit
} from "lucide-react";
import { Button } from "../components/ui/button";
import { Avatar, AvatarFallback } from "../components/ui/avatar";
import { Separator } from "../components/ui/separator";

export function ProfilePage() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: Edit, label: "Edit Profile", onClick: () => {} },
    { icon: Bell, label: "Notifications", onClick: () => {} },
    { icon: Shield, label: "Privacy & Safety", onClick: () => {} },
    { icon: Settings, label: "Settings", onClick: () => {} },
  ];

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold">Profile</h1>
        <p className="text-sm text-blue-100 mt-1">Manage your account</p>
      </header>

      {/* Profile Info */}
      <div className="bg-white p-6">
        <div className="flex items-center gap-4 mb-6">
          <Avatar className="w-20 h-20">
            <AvatarFallback className="bg-blue-600 text-white text-2xl font-semibold">
              JD
            </AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-xl font-bold text-gray-900">John Doe</h2>
            <p className="text-sm text-gray-600">UNIMA Student</p>
            <p className="text-xs text-gray-500 mt-1">Member since Feb 2026</p>
          </div>
        </div>

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-3 text-gray-600">
            <Mail className="w-4 h-4" />
            <span>john.doe@unima.ac.mw</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <Phone className="w-4 h-4" />
            <span>+265 991 234 567</span>
          </div>
          <div className="flex items-center gap-3 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>Zomba, Malawi</span>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="bg-white p-4 mt-2">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">Your Activity</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center p-3 bg-red-50 rounded-lg">
            <p className="text-2xl font-bold text-red-600">3</p>
            <p className="text-xs text-gray-600 mt-1">Items Lost</p>
          </div>
          <div className="text-center p-3 bg-green-50 rounded-lg">
            <p className="text-2xl font-bold text-green-600">5</p>
            <p className="text-xs text-gray-600 mt-1">Items Found</p>
          </div>
          <div className="text-center p-3 bg-blue-50 rounded-lg">
            <p className="text-2xl font-bold text-blue-600">12</p>
            <p className="text-xs text-gray-600 mt-1">Total Posts</p>
          </div>
        </div>
      </div>

      {/* Menu Options */}
      <div className="bg-white mt-2 divide-y">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={item.onClick}
            className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 transition-colors"
          >
            <item.icon className="w-5 h-5 text-gray-600" />
            <span className="flex-1 text-left text-gray-900">{item.label}</span>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        ))}
      </div>

      {/* My Posts */}
      <div className="bg-white mt-2 p-4">
        <h3 className="text-sm font-semibold text-gray-900 mb-3">My Posts</h3>
        <div className="space-y-2">
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => navigate("/browse")}
          >
            View My Lost Items
          </Button>
          <Button 
            variant="outline" 
            className="w-full justify-start"
            onClick={() => navigate("/browse")}
          >
            View My Found Items
          </Button>
        </div>
      </div>

      {/* Logout */}
      <div className="p-4 mt-2">
        <Button 
          variant="outline" 
          className="w-full text-red-600 border-red-200 hover:bg-red-50"
        >
          <LogOut className="w-5 h-5 mr-2" />
          Log Out
        </Button>
      </div>

      {/* App Info */}
      <div className="p-4 text-center text-sm text-gray-500">
        <p>UniFind v1.0.0</p>
        <p className="mt-1">UNIMA Lost & Found Platform</p>
      </div>
    </>
  );
}
