import { useState } from "react";
import { Search, MoreVertical } from "lucide-react";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback } from "../components/ui/avatar";

interface Message {
  id: string;
  userName: string;
  userInitials: string;
  lastMessage: string;
  timestamp: string;
  unread: boolean;
  itemTitle: string;
}

const mockMessages: Message[] = [
  {
    id: "1",
    userName: "Sarah Johnson",
    userInitials: "SJ",
    lastMessage: "Yes, I found it near the library entrance",
    timestamp: "2h ago",
    unread: true,
    itemTitle: "iPhone 14 Pro"
  },
  {
    id: "2",
    userName: "Mike Chen",
    userInitials: "MC",
    lastMessage: "Can we meet tomorrow at 2pm?",
    timestamp: "5h ago",
    unread: true,
    itemTitle: "Blue Backpack"
  },
  {
    id: "3",
    userName: "Emma Davis",
    userInitials: "ED",
    lastMessage: "Thank you so much for finding my ID!",
    timestamp: "1d ago",
    unread: false,
    itemTitle: "Student ID Card"
  },
  {
    id: "4",
    userName: "Alex Wilson",
    userInitials: "AW",
    lastMessage: "Is it still available?",
    timestamp: "2d ago",
    unread: false,
    itemTitle: "Chemistry Textbook"
  },
];

export function MessagesPage() {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredMessages = mockMessages.filter(message =>
    message.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.itemTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    message.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <>
      {/* Header */}
      <header className="bg-blue-600 text-white p-4 sticky top-0 z-10">
        <h1 className="text-2xl font-bold">Messages</h1>
        <p className="text-sm text-blue-100 mt-1">Chat with other users</p>
      </header>

      {/* Search */}
      <div className="p-4 bg-white border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      {/* Messages List */}
      <main className="divide-y">
        {filteredMessages.length === 0 ? (
          <div className="p-8 text-center">
            <p className="text-gray-500">No messages found</p>
          </div>
        ) : (
          filteredMessages.map((message) => (
            <div
              key={message.id}
              className={`p-4 hover:bg-gray-50 cursor-pointer transition-colors ${
                message.unread ? "bg-blue-50" : "bg-white"
              }`}
            >
              <div className="flex gap-3">
                <Avatar className="w-12 h-12">
                  <AvatarFallback className="bg-blue-600 text-white font-semibold">
                    {message.userInitials}
                  </AvatarFallback>
                </Avatar>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className={`font-semibold text-gray-900 ${message.unread ? "font-bold" : ""}`}>
                      {message.userName}
                    </h3>
                    <span className="text-xs text-gray-500 whitespace-nowrap ml-2">
                      {message.timestamp}
                    </span>
                  </div>
                  
                  <p className="text-sm text-blue-600 mb-1">{message.itemTitle}</p>
                  
                  <p className={`text-sm text-gray-600 truncate ${message.unread ? "font-medium" : ""}`}>
                    {message.lastMessage}
                  </p>
                </div>

                <button className="text-gray-400 hover:text-gray-600 self-start mt-1">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))
        )}
      </main>

      {filteredMessages.length === 0 && mockMessages.length > 0 && (
        <div className="p-8 text-center">
          <Search className="w-12 h-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500">No messages match your search</p>
        </div>
      )}

      {mockMessages.length === 0 && (
        <div className="p-8 text-center">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Search className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="font-semibold text-gray-900 mb-2">No messages yet</h3>
          <p className="text-sm text-gray-600">
            Start a conversation by contacting item posters
          </p>
        </div>
      )}
    </>
  );
}
