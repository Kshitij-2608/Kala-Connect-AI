'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { 
  PenTool, 
  Camera, 
  Palette, 
  Plus, 
  Package, 
  User, 
  TrendingUp, 
  Upload,
  Download,
  Eye,
  Edit,
  Trash2,
  Star,
  MessageCircle,
  Image as ImageIcon,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  // Check if user is authenticated
  useEffect(() => {
    if (!user) {
      router.push('/');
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
        inStock: true,
        aiDescription: 'Elegant handwoven silk scarf featuring traditional Rajasthani patterns...',
        aiStory: 'Crafted using age-old techniques passed down through generations...'
      },
      {
        id: '2',
        name: 'Embroidered Cotton Bag',
        price: 1200,
        currency: 'INR',
        mainImage: '/api/placeholder/300/300',
        category: 'Bags',
        inStock: true,
        aiDescription: 'Beautiful embroidered cotton bag with intricate mirror work...',
        aiStory: 'Each bag tells a story of traditional craftsmanship...'
      }
    ]);
  }, []);

  const stats = {
    totalProducts: products.length,
    totalViews: 1250,
    totalOrders: 45,
    revenue: 89500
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
              <Badge variant="outline">Artisan Dashboard</Badge>
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center">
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
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="ai-tools">AI Tools</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
            <TabsTrigger value="messages">Messages</TabsTrigger>
          </TabsList>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Products</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalProducts}</div>
                  <p className="text-xs text-muted-foreground">+2 from last month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Views</CardTitle>
                  <Eye className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalViews}</div>
                  <p className="text-xs text-muted-foreground">+12% from last week</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Orders</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalOrders}</div>
                  <p className="text-xs text-muted-foreground">+8 from last month</p>
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Revenue</CardTitle>
                  <TrendingUp className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">₹{stats.revenue.toLocaleString()}</div>
                  <p className="text-xs text-muted-foreground">+20% from last month</p>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Recent Products</CardTitle>
                  <CardDescription>Your latest product listings</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {products.slice(0, 3).map((product) => (
                      <div key={product.id} className="flex items-center space-x-4">
                        <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                        <div className="flex-1">
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">₹{product.price}</p>
                        </div>
                        <Badge variant={product.inStock ? "default" : "secondary"}>
                          {product.inStock ? "In Stock" : "Out of Stock"}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks you can perform</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button className="w-full justify-start" onClick={() => setActiveTab('products')}>
                    <Plus className="mr-2 h-4 w-4" />
                    Add New Product
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab('ai-tools')}>
                    <PenTool className="mr-2 h-4 w-4" />
                    Generate Product Description
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab('ai-tools')}>
                    <Camera className="mr-2 h-4 w-4" />
                    Create AI Photoshoot
                  </Button>
                  <Button variant="outline" className="w-full justify-start" onClick={() => setActiveTab('ai-tools')}>
                    <Palette className="mr-2 h-4 w-4" />
                    Get Trend Insights
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Your Products</h2>
                <p className="text-muted-foreground">Manage your product listings</p>
              </div>
              <Dialog>
                <DialogTrigger asChild>
                  <Button>
                    <Plus className="mr-2 h-4 w-4" />
                    Add Product
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Add New Product</DialogTitle>
                    <DialogDescription>
                      Create a new product listing for your craft.
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="product-name">Product Name</Label>
                      <Input id="product-name" placeholder="Enter product name" />
                    </div>
                    <div>
                      <Label htmlFor="product-price">Price (₹)</Label>
                      <Input id="product-price" type="number" placeholder="Enter price" />
                    </div>
                    <div>
                      <Label htmlFor="product-category">Category</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select category" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="accessories">Accessories</SelectItem>
                          <SelectItem value="home-decor">Home Decor</SelectItem>
                          <SelectItem value="clothing">Clothing</SelectItem>
                          <SelectItem value="jewelry">Jewelry</SelectItem>
                          <SelectItem value="art">Art</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="product-description">Description</Label>
                      <Textarea id="product-description" placeholder="Describe your product" />
                    </div>
                    <Button className="w-full">Create Product</Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map((product) => (
                <Card key={product.id} className="hover:shadow-lg transition-shadow duration-300">
                  <div className="aspect-square bg-gray-200 rounded-t-lg"></div>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold">{product.name}</h3>
                      <Badge variant={product.inStock ? "default" : "secondary"}>
                        {product.inStock ? "In Stock" : "Out of Stock"}
                      </Badge>
                    </div>
                    <p className="text-2xl font-bold text-orange-600 mb-2">₹{product.price}</p>
                    <p className="text-sm text-muted-foreground mb-4">{product.category}</p>
                    <div className="flex space-x-2">
                      <Button size="sm" variant="outline">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="outline">
                        <Trash2 className="h-4 w-4" />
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
              <h2 className="text-2xl font-bold">AI Tools</h2>
              <p className="text-muted-foreground">Leverage AI to enhance your craft business</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Product Description Generator */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2">
                    <PenTool className="h-6 w-6 text-purple-600" />
                  </div>
                  <CardTitle>Product Description Prodigy</CardTitle>
                  <CardDescription>
                    Generate SEO-friendly product descriptions with AI
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <Upload className="mr-2 h-4 w-4" />
                        Generate Description
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Generate Product Description</DialogTitle>
                        <DialogDescription>
                          Upload a product image and provide details to generate an AI-powered description.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="product-image">Product Image</Label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <ImageIcon className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600">Click to upload image</p>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="product-name-input">Product Name</Label>
                          <Input id="product-name-input" placeholder="Enter product name" />
                        </div>
                        <div>
                          <Label htmlFor="product-tags">Tags (comma separated)</Label>
                          <Input id="product-tags" placeholder="handmade, traditional, artisan" />
                        </div>
                        <Button className="w-full bg-purple-600 hover:bg-purple-700">
                          Generate Description
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              {/* AI Photoshoot */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2">
                    <Camera className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardTitle>Visual Virtuoso</CardTitle>
                  <CardDescription>
                    Create professional lifestyle images from your product photos
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <Camera className="mr-2 h-4 w-4" />
                        AI Photoshoot
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>AI Photoshoot</DialogTitle>
                        <DialogDescription>
                          Upload a product photo to generate professional lifestyle images.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="photoshoot-image">Product Photo</Label>
                          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                            <Camera className="h-8 w-8 mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-600">Upload product photo</p>
                          </div>
                        </div>
                        <div>
                          <Label htmlFor="photoshoot-name">Product Name</Label>
                          <Input id="photoshoot-name" placeholder="Enter product name" />
                        </div>
                        <div>
                          <Label htmlFor="photoshoot-style">Style Preference</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select style" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="natural">Natural Setting</SelectItem>
                              <SelectItem value="modern">Modern Interior</SelectItem>
                              <SelectItem value="traditional">Traditional</SelectItem>
                              <SelectItem value="minimalist">Minimalist</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full bg-blue-600 hover:bg-blue-700">
                          Generate Lifestyle Images
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              {/* Trend Analysis */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center mb-2">
                    <Palette className="h-6 w-6 text-pink-600" />
                  </div>
                  <CardTitle>Trend Fusion Engine</CardTitle>
                  <CardDescription>
                    Get insights on trending colors, styles, and materials
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <TrendingUp className="mr-2 h-4 w-4" />
                        Analyze Trends
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Trend Analysis</DialogTitle>
                        <DialogDescription>
                          Get insights on current market trends for your craft type.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="craft-type">Craft Type</Label>
                          <Input id="craft-type" placeholder="e.g., Textile, Pottery, Jewelry" />
                        </div>
                        <div>
                          <Label htmlFor="craft-category">Category</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select category" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="accessories">Accessories</SelectItem>
                              <SelectItem value="home-decor">Home Decor</SelectItem>
                              <SelectItem value="clothing">Clothing</SelectItem>
                              <SelectItem value="jewelry">Jewelry</SelectItem>
                              <SelectItem value="art">Art</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="season">Season</Label>
                          <Select>
                            <SelectTrigger>
                              <SelectValue placeholder="Select season" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="spring">Spring</SelectItem>
                              <SelectItem value="summer">Summer</SelectItem>
                              <SelectItem value="autumn">Autumn</SelectItem>
                              <SelectItem value="winter">Winter</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <Button className="w-full bg-pink-600 hover:bg-pink-700">
                          Analyze Trends
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>

              {/* Artisan Story Weaver */}
              <Card className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2">
                    <PenTool className="h-6 w-6 text-green-600" />
                  </div>
                  <CardTitle>Artisan Story Weaver</CardTitle>
                  <CardDescription>
                    Transform your story into a compelling artisan profile
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="w-full">
                        <PenTool className="mr-2 h-4 w-4" />
                        Craft My Story
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-md">
                      <DialogHeader>
                        <DialogTitle>Craft Your Story</DialogTitle>
                        <DialogDescription>
                          Share your journey and let AI help you tell your story.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="artisan-input">Your Story</Label>
                          <Textarea 
                            id="artisan-input" 
                            placeholder="Tell us about your craft, journey, inspiration..."
                            rows={4}
                          />
                        </div>
                        <div>
                          <Label htmlFor="craft-type-input">Craft Type</Label>
                          <Input id="craft-type-input" placeholder="e.g., Handloom, Pottery" />
                        </div>
                        <div>
                          <Label htmlFor="experience">Years of Experience</Label>
                          <Input id="experience" type="number" placeholder="Years" />
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          Generate My Story
                        </Button>
                      </div>
                    </DialogContent>
                  </Dialog>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Analytics</h2>
              <p className="text-muted-foreground">Track your business performance</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Product Performance</CardTitle>
                  <CardDescription>Views and engagement metrics</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {products.map((product) => (
                      <div key={product.id} className="flex items-center justify-between">
                        <div>
                          <p className="font-medium">{product.name}</p>
                          <p className="text-sm text-muted-foreground">{product.category}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-medium">{Math.floor(Math.random() * 500) + 100} views</p>
                          <p className="text-sm text-muted-foreground">{Math.floor(Math.random() * 20) + 5} orders</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Monthly revenue breakdown</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span>This Month</span>
                      <span className="font-medium">₹{(stats.revenue * 0.3).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Last Month</span>
                      <span className="font-medium">₹{(stats.revenue * 0.25).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Total Revenue</span>
                      <span className="font-medium">₹{stats.revenue.toLocaleString()}</span>
                    </div>
                    <Progress value={75} className="mt-4" />
                    <p className="text-sm text-muted-foreground">75% of monthly goal achieved</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Messages Tab */}
          <TabsContent value="messages" className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold">Messages</h2>
              <p className="text-muted-foreground">Communicate with buyers and customers</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Card className="lg:col-span-1">
                <CardHeader>
                  <CardTitle>Conversations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="p-3 bg-orange-50 rounded-lg cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">Rahul Kumar</span>
                        <Badge variant="secondary">New</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">Interested in silk scarf...</p>
                    </div>
                    <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">Anita Patel</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Custom order inquiry</p>
                    </div>
                    <div className="p-3 hover:bg-gray-50 rounded-lg cursor-pointer">
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-medium">Vikram Singh</span>
                      </div>
                      <p className="text-sm text-muted-foreground">Shipping question</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="lg:col-span-2">
                <CardHeader>
                  <CardTitle>Chat with Rahul Kumar</CardTitle>
                  <CardDescription>Discussing Handwoven Silk Scarf</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Hi! I'm interested in your handwoven silk scarf. Is it available in blue color?</p>
                        <p className="text-xs text-muted-foreground mt-1">2 hours ago</p>
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <div className="bg-orange-600 text-white rounded-lg p-3 max-w-xs">
                        <p className="text-sm">Hello Rahul! Yes, I can create the silk scarf in blue color. It will take about 3-4 days to make.</p>
                        <p className="text-xs text-orange-100 mt-1">1 hour ago</p>
                      </div>
                    </div>
                    <div className="flex justify-start">
                      <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                        <p className="text-sm">That sounds great! What would be the price for a custom blue scarf?</p>
                        <p className="text-xs text-muted-foreground mt-1">30 minutes ago</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-6 flex space-x-2">
                    <Input placeholder="Type your message..." className="flex-1" />
                    <Button>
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