import { useState } from "react";
import { Card } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "../components/ui/avatar";
import { Badge } from "../components/ui/badge";
import { ScrollArea } from "../components/ui/scroll-area";
import { Send, Paperclip, Search, MoreVertical } from "lucide-react";

const mockConversations = [
  {
    id: 1,
    name: "Sarah Johnson",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    lastMessage: "Hi! Can we adjust the pickup time to 7 AM?",
    time: "10 mins ago",
    unread: 2,
    online: true,
  },
  {
    id: 2,
    name: "Michael Chen",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    lastMessage: "What camera equipment do you recommend?",
    time: "1 hour ago",
    unread: 1,
    online: false,
  },
  {
    id: 3,
    name: "Emma Williams",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    lastMessage: "Thank you for the itinerary!",
    time: "3 hours ago",
    unread: 0,
    online: true,
  },
  {
    id: 4,
    name: "David Martinez",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop",
    lastMessage: "The safari was amazing! Thank you so much.",
    time: "Yesterday",
    unread: 0,
    online: false,
  },
  {
    id: 5,
    name: "Lisa Anderson",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop",
    lastMessage: "Is the tour suitable for kids?",
    time: "2 days ago",
    unread: 0,
    online: false,
  },
];

const mockMessages = {
  1: [
    {
      id: 1,
      senderId: 1,
      message: "Hi John! I'm so excited about the safari on April 20th!",
      time: "2:30 PM",
      isMe: false,
    },
    {
      id: 2,
      senderId: "me",
      message: "Hi Sarah! I'm excited too. It's going to be an amazing experience!",
      time: "2:35 PM",
      isMe: true,
    },
    {
      id: 3,
      senderId: 1,
      message: "Quick question - would it be possible to adjust the pickup time to 7 AM instead of 6 AM?",
      time: "2:40 PM",
      isMe: false,
    },
    {
      id: 4,
      senderId: 1,
      message: "We have a young child and want to make sure everyone is well-rested.",
      time: "2:40 PM",
      isMe: false,
    },
  ],
  2: [
    {
      id: 1,
      senderId: 2,
      message: "Hello! I'm a professional photographer and very excited about the wildlife photography tour.",
      time: "1:15 PM",
      isMe: false,
    },
    {
      id: 2,
      senderId: "me",
      message: "Great! We'll have plenty of opportunities for amazing shots.",
      time: "1:20 PM",
      isMe: true,
    },
    {
      id: 3,
      senderId: 2,
      message: "What camera equipment do you recommend? I'm bringing my Canon with telephoto lenses.",
      time: "1:25 PM",
      isMe: false,
    },
  ],
};

export function GuideMessages() {
  const [selectedConversation, setSelectedConversation] = useState(mockConversations[0]);
  const [messageText, setMessageText] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [showConversationList, setShowConversationList] = useState(true);

  const currentMessages = mockMessages[selectedConversation.id as keyof typeof mockMessages] || [];

  const handleSendMessage = () => {
    if (messageText.trim()) {
      console.log("Send message:", messageText);
      setMessageText("");
    }
  };

  const handleSelectConversation = (conversation: typeof mockConversations[0]) => {
    setSelectedConversation(conversation);
    setShowConversationList(false);
  };

  const filteredConversations = mockConversations.filter((conv) =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6 pb-20 lg:pb-8">
      {/* Header - Mobile */}
      <div className="lg:hidden">
        <h1 className="text-3xl font-bold mb-2">Messages</h1>
        <p className="text-gray-600">Chat with your travelers</p>
      </div>

      {/* Messages Container */}
      <Card className="h-[calc(100vh-16rem)] lg:h-[calc(100vh-12rem)] overflow-hidden">
        <div className="flex h-full">
          {/* Conversations List - Desktop always visible, Mobile conditionally */}
          <div
            className={`${
              showConversationList ? "flex" : "hidden"
            } lg:flex flex-col w-full lg:w-80 border-r border-gray-200`}
          >
            {/* Search Header */}
            <div className="p-4 border-b border-gray-200">
              <h2 className="hidden lg:block text-xl font-bold mb-4">Messages</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  className="pl-10"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Conversations List */}
            <ScrollArea className="flex-1">
              <div className="p-2">
                {filteredConversations.map((conversation) => (
                  <div
                    key={conversation.id}
                    className={`p-3 rounded-lg cursor-pointer transition-all mb-1 ${
                      selectedConversation.id === conversation.id
                        ? "bg-[#E67E22]/10 border border-[#E67E22]/20"
                        : "hover:bg-gray-100"
                    }`}
                    onClick={() => handleSelectConversation(conversation)}
                  >
                    <div className="flex items-start gap-3">
                      <div className="relative">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={conversation.avatar} />
                          <AvatarFallback>{conversation.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        {conversation.online && (
                          <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                        )}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <p className="font-semibold text-sm truncate">{conversation.name}</p>
                          <span className="text-xs text-gray-500 flex-shrink-0">
                            {conversation.time}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600 truncate">{conversation.lastMessage}</p>
                      </div>
                      {conversation.unread > 0 && (
                        <Badge className="bg-[#E67E22] hover:bg-[#E67E22] text-white">
                          {conversation.unread}
                        </Badge>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Chat Window - Desktop always visible, Mobile conditionally */}
          <div
            className={`${
              showConversationList ? "hidden" : "flex"
            } lg:flex flex-col flex-1`}
          >
            {/* Chat Header */}
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Button
                  variant="ghost"
                  size="sm"
                  className="lg:hidden"
                  onClick={() => setShowConversationList(true)}
                >
                  ←
                </Button>
                <div className="relative">
                  <Avatar className="w-10 h-10">
                    <AvatarImage src={selectedConversation.avatar} />
                    <AvatarFallback>{selectedConversation.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {selectedConversation.online && (
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                  )}
                </div>
                <div>
                  <p className="font-semibold">{selectedConversation.name}</p>
                  <p className="text-xs text-gray-500">
                    {selectedConversation.online ? "Active now" : "Offline"}
                  </p>
                </div>
              </div>
              <Button variant="ghost" size="sm">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {currentMessages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.isMe ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] ${
                        message.isMe
                          ? "bg-[#E67E22] text-white"
                          : "bg-gray-100 text-gray-900"
                      } rounded-lg p-3`}
                    >
                      <p className="text-sm">{message.message}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.isMe ? "text-white/70" : "text-gray-500"
                        }`}
                      >
                        {message.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-gray-200">
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <Paperclip className="w-5 h-5" />
                </Button>
                <Input
                  placeholder="Type your message..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-[#E67E22] hover:bg-[#D35400] flex-shrink-0"
                  disabled={!messageText.trim()}
                >
                  <Send className="w-5 h-5" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter to send • Shift + Enter for new line
              </p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
