'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { 
  MessageCircle, 
  Search, 
  Send, 
  MoreVertical, 
  Phone, 
  Video,
  Paperclip,
  Smile,
  Clock,
  Check,
  CheckCheck
} from 'lucide-react';

interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  translatedContent?: string;
  read: boolean;
  createdAt: string;
  sender: {
    id: string;
    name: string;
    email: string;
  };
  receiver: {
    id: string;
    name: string;
    email: string;
  };
}

interface Conversation {
  id: string;
  user: {
    id: string;
    name: string;
    email: string;
    avatar?: string;
    online: boolean;
    lastSeen?: string;
  };
  lastMessage: string;
  timestamp: string;
  unread: number;
  product?: string;
}

export default function Messages() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversation, setActiveConversation] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  // Mock conversations data
  useEffect(() => {
    const mockConversations: Conversation[] = [
      {
        id: '1',
        user: {
          id: 'user1',
          name: 'Rahul Kumar',
          email: 'rahul@example.com',
          online: true,
          avatar: '/api/placeholder/40/40'
        },
        lastMessage: 'Hi! I\'m interested in your handwoven silk scarf. Is it available in blue color?',
        timestamp: '2 hours ago',
        unread: 2,
        product: 'Handwoven Silk Scarf'
      },
      {
        id: '2',
        user: {
          id: 'user2',
          name: 'Anita Patel',
          email: 'anita@example.com',
          online: false,
          lastSeen: '1 hour ago',
          avatar: '/api/placeholder/40/40'
        },
        lastMessage: 'Thank you! The bag is beautiful. Can you make another one in red?',
        timestamp: '5 hours ago',
        unread: 0,
        product: 'Embroidered Cotton Bag'
      },
      {
        id: '3',
        user: {
          id: 'user3',
          name: 'Vikram Singh',
          email: 'vikram@example.com',
          online: true,
          avatar: '/api/placeholder/40/40'
        },
        lastMessage: 'What\'s the shipping cost to Delhi?',
        timestamp: '1 day ago',
        unread: 1,
        product: 'Blue Pottery Vase'
      },
      {
        id: '4',
        user: {
          id: 'user4',
          name: 'Meena Devi',
          email: 'meena@example.com',
          online: false,
          lastSeen: '2 days ago',
          avatar: '/api/placeholder/40/40'
        },
        lastMessage: 'I love the Madhubani painting! Can you customize it with my family name?',
        timestamp: '2 days ago',
        unread: 0,
        product: 'Madhubani Painting'
      },
      {
        id: '5',
        user: {
          id: 'user5',
          name: 'Suresh Reddy',
          email: 'suresh@example.com',
          online: false,
          lastSeen: '3 days ago',
          avatar: '/api/placeholder/40/40'
        },
        lastMessage: 'The silver necklace is perfect for my wife\'s birthday. Thank you!',
        timestamp: '3 days ago',
        unread: 0,
        product: 'Tribal Silver Necklace'
      }
    ];

    setConversations(mockConversations);
  }, []);

  // Mock messages data
  useEffect(() => {
    if (activeConversation) {
      const mockMessages: Message[] = [
        {
          id: '1',
          senderId: 'user1',
          receiverId: 'current-user',
          content: 'Hi! I\'m interested in your handwoven silk scarf. Is it available in blue color?',
          read: true,
          createdAt: '2024-01-15T10:30:00Z',
          sender: {
            id: 'user1',
            name: 'Rahul Kumar',
            email: 'rahul@example.com'
          },
          receiver: {
            id: 'current-user',
            name: 'Current User',
            email: 'current@example.com'
          }
        },
        {
          id: '2',
          senderId: 'current-user',
          receiverId: 'user1',
          content: 'Hello Rahul! Yes, I can create the silk scarf in blue color. It will take about 3-4 days to make.',
          read: true,
          createdAt: '2024-01-15T11:15:00Z',
          sender: {
            id: 'current-user',
            name: 'Current User',
            email: 'current@example.com'
          },
          receiver: {
            id: 'user1',
            name: 'Rahul Kumar',
            email: 'rahul@example.com'
          }
        },
        {
          id: '3',
          senderId: 'user1',
          receiverId: 'current-user',
          content: 'That sounds great! What would be the price for a custom blue scarf?',
          read: false,
          createdAt: '2024-01-15T11:45:00Z',
          sender: {
            id: 'user1',
            name: 'Rahul Kumar',
            email: 'rahul@example.com'
          },
          receiver: {
            id: 'current-user',
            name: 'Current User',
            email: 'current@example.com'
          }
        }
      ];

      setMessages(mockMessages);
    }
  }, [activeConversation]);

  const filteredConversations = conversations.filter(conv =>
    conv.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.lastMessage.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (conv.product && conv.product.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSendMessage = () => {
    if (newMessage.trim() === '') return;

    const newMessageObj: Message = {
      id: Date.now().toString(),
      senderId: 'current-user',
      receiverId: activeConversation || '',
      content: newMessage,
      read: false,
      createdAt: new Date().toISOString(),
      sender: {
        id: 'current-user',
        name: 'Current User',
        email: 'current@example.com'
      },
      receiver: {
        id: activeConversation || '',
        name: '',
        email: ''
      }
    };

    setMessages([...messages, newMessageObj]);
    setNewMessage('');
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) {
      return 'Just now';
    } else if (diffInHours < 24) {
      return `${diffInHours}h ago`;
    } else {
      return date.toLocaleDateString();
    }
  };

  const activeConvData = conversations.find(conv => conv.id === activeConversation);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
              <Badge variant="outline" className="ml-3">
                {conversations.reduce((acc, conv) => acc + conv.unread, 0)} unread
              </Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Phone className="h-4 w-4 mr-2" />
                Call
              </Button>
              <Button variant="outline" size="sm">
                <Video className="h-4 w-4 mr-2" />
                Video
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-200px)]">
          {/* Conversations List */}
          <Card className="lg:col-span-1 flex flex-col">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Conversations</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="flex-1 p-0">
              <ScrollArea className="h-[calc(100vh-300px)]">
                <div className="space-y-1">
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      className={`p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200 ${
                        activeConversation === conversation.id ? 'bg-orange-50 border-l-4 border-orange-600' : ''
                      }`}
                      onClick={() => setActiveConversation(conversation.id)}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={conversation.user.avatar} />
                            <AvatarFallback>
                              {conversation.user.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          {conversation.user.online && (
                            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-white"></div>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <h3 className="text-sm font-medium text-gray-900 truncate">
                              {conversation.user.name}
                            </h3>
                            <span className="text-xs text-gray-500">
                              {conversation.timestamp}
                            </span>
                          </div>
                          <p className="text-sm text-gray-600 truncate">
                            {conversation.lastMessage}
                          </p>
                          {conversation.product && (
                            <Badge variant="secondary" className="mt-1 text-xs">
                              {conversation.product}
                            </Badge>
                          )}
                          {conversation.unread > 0 && (
                            <Badge className="mt-1 text-xs">
                              {conversation.unread} unread
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Chat Area */}
          <Card className="lg:col-span-2 flex flex-col">
            {activeConversation ? (
              <>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={activeConvData?.user.avatar} />
                        <AvatarFallback>
                          {activeConvData?.user.name.split(' ').map(n => n[0]).join('')}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">
                          {activeConvData?.user.name}
                        </h3>
                        <div className="flex items-center space-x-2">
                          <div className={`w-2 h-2 rounded-full ${activeConvData?.user.online ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                          <span className="text-xs text-gray-500">
                            {activeConvData?.user.online ? 'Online' : 'Offline'}
                          </span>
                          {activeConvData?.product && (
                            <Badge variant="outline" className="text-xs">
                              {activeConvData.product}
                            </Badge>
                          )}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <MoreVertical className="h-4 w-4" />
                    </Button>
                  </div>
                </CardHeader>
                
                <Separator />
                
                <CardContent className="flex-1 p-0">
                  <ScrollArea className="h-[calc(100vh-400px)] p-4">
                    <div className="space-y-4">
                      {messages.map((message) => (
                        <div
                          key={message.id}
                          className={`flex ${message.senderId === 'current-user' ? 'justify-end' : 'justify-start'}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              message.senderId === 'current-user'
                                ? 'bg-orange-600 text-white'
                                : 'bg-gray-200 text-gray-900'
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs opacity-70">
                                {formatTime(message.createdAt)}
                              </span>
                              {message.senderId === 'current-user' && (
                                <div className="ml-2">
                                  {message.read ? (
                                    <CheckCheck className="h-3 w-3 opacity-70" />
                                  ) : (
                                    <Check className="h-3 w-3 opacity-70" />
                                  )}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </CardContent>
                
                <Separator />
                
                <CardContent className="p-4">
                  <div className="flex items-center space-x-2">
                    <Button variant="ghost" size="sm">
                      <Paperclip className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="sm">
                      <Smile className="h-4 w-4" />
                    </Button>
                    <Input
                      placeholder="Type your message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                          handleSendMessage();
                        }
                      }}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage} size="sm">
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </>
            ) : (
              <CardContent className="flex-1 flex items-center justify-center">
                <div className="text-center">
                  <MessageCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No conversation selected</h3>
                  <p className="text-gray-500">Select a conversation to start messaging</p>
                </div>
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}