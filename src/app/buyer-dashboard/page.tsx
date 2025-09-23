'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  Search, 
  Heart, 
  ShoppingCart, 
  Package, 
  User, 
  TrendingUp, 
  Star,
  MessageCircle,
  Image as ImageIcon,
  LogOut,
  Filter,
  MapPin,
  Clock,
  Truck,
  CheckCircle,
  Eye,
  Gift
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';

export default function BuyerDashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('discover');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Check if user is authenticated and is a buyer
  useEffect(() => {
    if (!user) {
      router.push('/');
      return;
    }
    if (user.role !== 'BUYER') {
      router.push('/dashboard');
      return;
    }
  }, [user, router]);

  useEffect(() => {
    // Simulate products data
    setProducts([
      {
        id: '1',
        name: 'Handwoven Silk Scarf',
        price: 2500,
        currency: 'INR',
        mainImage: '/api/placeholder/300/300',
        category: 'Accessories',
        artisan: 'Rajesh Kumar',
        location: 'Jaipur, Rajasthan',
        rating: 4.8,
        reviews: 124,
        inStock: true,
        description: 'Elegant handwoven silk scarf featuring traditional Rajasthani patterns'
      },
      {
        id: '2',
        name: 'Embroidered Cotton Bag',
        price: 1200,
        currency: 'INR',
        mainImage: '/api/placeholder/300/300',
        category: 'Bags',
        artisan: 'Meera Sharma',
        location: 'Delhi, NCR',
        rating: 4.6,
        reviews: 89,
        inStock: true,
        description: 'Beautiful embroidered cotton bag with intricate mirror work'
      },
      {
        id: '3',
        name: 'Terracotta Jewelry Set',
        price: 1800,
        currency: 'INR',
        mainImage: '/api/placeholder/300/300',
        category: 'Jewelry',
        artisan: 'Anita Patel',
        location: 'Kolkata, West Bengal',
        rating: 4.9,
        reviews: 156,
        inStock: true,
        description: 'Handcrafted terracotta jewelry set with natural earth tones'
      },
      {
        id: '4',
        name: 'Madhubani Painting',
        price: 3500,
        currency: 'INR',
        mainImage: '/api/placeholder/300/300',
        category: 'Art',
        artisan: 'Suresh Prasad',
        location: 'Mithila, Bihar',
        rating: 5.0,
        reviews: 67,
        inStock: false,
        description: 'Traditional Madhubani painting depicting rural life scenes'
      }
    ]);

    // Simulate orders data
    setOrders([
      {
        id: 'ORD-001',
        date: '2024-01-15',
        status: 'DELIVERED',
        total: 3700,
        items: 2,
        products: ['Handwoven Silk Scarf', 'Embroidered Cotton Bag']
      },
      {
        id: 'ORD-002',
        date: '2024-01-20',
        status: 'SHIPPED',
        total: 1800,
        items: 1,
        products: ['Terracotta Jewelry Set']
      }
    ]);

    // Simulate wishlist data
    setWishlist([
      {
        id: '3',
        name: 'Terracotta Jewelry Set',
        price: 1800,
        currency: 'INR',
        mainImage: '/api/placeholder/300/300',
        artisan: 'Anita Patel'
      }
    ]);
  }, []);

  const stats = {
    totalOrders: orders.length,
    totalSpent: orders.reduce((sum, order) => sum + order.total, 0),
    wishlistItems: wishlist.length,
    savedAmount: 1250
  };

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.artisan.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'DELIVERED': return 'bg-green-100 text-green-800';
      case 'SHIPPED': return 'bg-blue-100 text-blue-800';
      case 'CONFIRMED': return 'bg-yellow-100 text-yellow-800';
      case 'PENDING': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">KalaConnect AI</h1>
            </div>
            <div className="flex items-center space-x-4">
              <Badge variant="outline">Buyer Dashboard</Badge>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                  <User className="h-4 w-4 text-white" />
                </div>
                <span className="text-sm font-medium">{user?.name}</span>
              </div>
              <Button variant="outline" size="sm" onClick={logout}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="discover">Discover</TabsTrigger>
            <TabsTrigger value="orders">My Orders</TabsTrigger>
            <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
            <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          {/* Discover Tab */}
          <TabsContent value="discover" className="space-y-6">
            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold">Discover Handicrafts</h2>
                <p className="text-muted-foreground">Explore unique artisan products from across India</p>
              </div>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                  <Input
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 w-64"
                  />
                </div>
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-40">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Accessories">Accessories</SelectItem>
                    <SelectItem value="Bags">Bags</SelectItem>
                    <SelectItem value="Jewelry">Jewelry</SelectItem>
                    <SelectItem value="Art">Art</SelectItem>
                    <SelectItem value="Home Decor">Home Decor</SelectItem>
                    <SelectItem value="Clothing">Clothing</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square bg-gray-200 rounded-t-lg relative">
                    <Button 
                      size="sm" 
                      variant="ghost" 
                      className="absolute top-2 right-2 p-2 bg-white/80 hover:bg-white"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                    {!product.inStock && (
                      <Badge className="absolute top-2 left-2 bg-red-100 text-red-800">
                        Out of Stock
                      </Badge>
                    )}
                  </div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-sm">{product.name}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        <span className="text-xs">{product.rating}</span>
                      </div>
                    </div>
                    <p className="text-lg font-bold text-orange-600 mb-2">₹{product.price}</p>
                    <p className="text-xs text-muted-foreground mb-2">by {product.artisan}</p>
                    <div className="flex items-center text-xs text-muted-foreground mb-3">
                      <MapPin className="h-3 w-3 mr-1" />
                      {product.location}
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1" disabled={!product.inStock}>
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        Add to Cart
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Orders Tab */}
          <TabsContent value="orders" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">My Orders</h2>
              <p className="text-muted-foreground">Track your orders and view order history</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalOrders}</div>
                  <p className="text-xs text-muted-foreground">Lifetime orders</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.totalSpent.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Supporting artisans</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Wishlist Items</CardTitle>
                  <Heart className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.wishlistItems}</div>
                  <p className="text-xs text-muted-foreground">Saved for later</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Saved Amount</CardTitle>
                  <Gift className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.savedAmount.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">Through discounts</p>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-4">
              {orders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-4 mb-2">
                          <h3 className="font-semibold">{order.id}</h3>
                          <Badge className={getStatusColor(order.status)}>
                            {order.status}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-1">
                          {order.date} • {order.items} items
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.products.join(', ')}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold">₹{order.total}</p>
                        <Button size="sm" variant="outline" className="mt-2">
                          View Details
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Wishlist Tab */}
          <TabsContent value="wishlist" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">My Wishlist</h2>
              <p className="text-muted-foreground">Products you've saved for later</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map((item) => (
                <Card key={item.id} className="hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{item.name}</h3>
                      <Button size="sm" variant="ghost">
                        <Heart className="h-4 w-4 text-red-500 fill-current" />
                      </Button>
                    </div>
                    <p className="text-lg font-bold text-orange-600 mb-2">₹{item.price}</p>
                    <p className="text-sm text-muted-foreground mb-4">by {item.artisan}</p>
                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <ShoppingCart className="h-3 w-3 mr-1" />
                        Add to Cart
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="h-3 w-3" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* AI Tools Tab */}
          <TabsContent value="ai-tools" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">AI Shopping Assistant</h2>
              <p className="text-muted-foreground">Get personalized recommendations and style matching</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Style Matcher */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <ImageIcon className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle>Style Matcher</CardTitle>
                  <CardDescription>
                    Upload your photo and get personalized product recommendations
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <ImageIcon className="mr-2 h-4 w-4" />
                        Match My Style
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Style Matching</DialogTitle>
                        <DialogDescription>
                          Upload a photo to get personalized product recommendations based on your style.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="style-photo">Your Photo</Label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <ImageIcon className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600">Click to upload photo</p>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="style-preference">Style Preference</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select your style" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="traditional">Traditional</SelectItem>
                              <SelectItem value="modern">Modern</SelectItem>
                              <SelectItem value="bohemian">Bohemian</SelectItem>
                              <SelectItem value="minimalist">Minimalist</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full">Get Recommendations</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              {/* Gift Finder */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <Gift className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle>Gift Finder</CardTitle>
                  <CardDescription>
                    AI-powered gift suggestions for any occasion
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <Gift className="mr-2 h-4 w-4" />
                        Find Perfect Gift
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Gift Finder</DialogTitle>
                        <DialogDescription>
                          Tell us about the recipient and occasion to get personalized gift recommendations.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="recipient">Recipient</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Who is the gift for?" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="friend">Friend</SelectItem>
                              <SelectItem value="family">Family</SelectItem>
                              <SelectItem value="partner">Partner</SelectItem>
                              <SelectItem value="colleague">Colleague</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="occasion">Occasion</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select occasion" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="birthday">Birthday</SelectItem>
                              <SelectItem value="anniversary">Anniversary</SelectItem>
                              <SelectItem value="wedding">Wedding</SelectItem>
                              <SelectItem value="festival">Festival</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="budget">Budget Range</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select budget" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="500-1000">₹500 - ₹1,000</SelectItem>
                              <SelectItem value="1000-2500">₹1,000 - ₹2,500</SelectItem>
                              <SelectItem value="2500-5000">₹2,500 - ₹5,000</SelectItem>
                              <SelectItem value="5000+">₹5,000+</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full">Find Gifts</Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              {/* Trend Alert */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                    <TrendingUp className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle>Trend Alert</CardTitle>
                  <CardDescription>
                    Get notified about trending products and new arrivals
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <Alert>
                      <TrendingUp className="h-4 w-4" />
                      <AlertDescription>
                        <strong>New Trend:</strong> Sustainable home decor items are gaining popularity!
                      </AlertDescription>
                    </Alert>
                    <Alert>
                      <Clock className="h-4 w-4" />
                      <AlertDescription>
                        <strong>Limited Time:</strong> 20% off on all handwoven textiles this week.
                      </AlertDescription>
                    </Alert>
                    <Button className="w-full" variant="outline">
                      View All Trends
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Messages</h2>
              <p className="text-muted-foreground">Communicate with artisans and sellers</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Conversations List */}
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle>Conversations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-blue-50 cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">Rajesh Kumar</h4>
                        <span className="text-xs text-muted-foreground">2h ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Thank you for your order!</p>
                      <Badge variant="secondary" className="text-xs mt-1">Artisan</Badge>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">Meera Sharma</h4>
                        <span className="text-xs text-muted-foreground">1d ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Custom order inquiry</p>
                      <Badge variant="secondary" className="text-xs mt-1">Artisan</Badge>
                    </div>
                    <div className="p-3 rounded-lg hover:bg-gray-50 cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-sm">Anita Patel</h4>
                        <span className="text-xs text-muted-foreground">3d ago</span>
                      </div>
                      <p className="text-xs text-muted-foreground">Product availability question</p>
                      <Badge variant="secondary" className="text-xs mt-1">Artisan</Badge>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Chat Area */}
              <Card className="lg:col-span-2">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-lg">Rajesh Kumar</CardTitle>
                      <CardDescription>Handwoven Silk Scarf Artisan</CardDescription>
                    </div>
                    <Badge variant="outline">Online</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4 mb-4">
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Hello! Thank you for your interest in my handwoven silk scarf.</p>
                        <span className="text-xs text-muted-foreground">2h ago</span>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-blue-600 text-white rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Hi! I'd like to know more about the materials used.</p>
                        <span className="text-xs text-blue-100">1h ago</span>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">The scarf is made from pure mulberry silk, handwoven using traditional techniques.</p>
                        <span className="text-xs text-muted-foreground">45m ago</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Input placeholder="Type your message..." className="flex-1" />
                    <Button size="sm">
                      <MessageCircle className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}