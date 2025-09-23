'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { MessageCircle, Heart, ShoppingCart, Search, Filter, MapPin, Star } from 'lucide-react';

export default function Gallery() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedLocation, setSelectedLocation] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Mock data for demonstration
  useEffect(() => {
    const mockProducts = [
      {
        id: '1',
        name: 'Handwoven Silk Scarf',
        description: 'Elegant handwoven silk scarf featuring traditional Rajasthani patterns with intricate zari work.',
        price: 2500,
        currency: 'INR',
        mainImage: '/api/placeholder/400/400',
        category: 'Accessories',
        inStock: true,
        artisan: {
          name: 'Priya Sharma',
          location: 'Jaipur, Rajasthan',
          craftType: 'Textile Art',
          avatar: '/api/placeholder/50/50',
          rating: 4.8
        },
        tags: ['silk', 'handwoven', 'traditional', 'rajasthani'],
        aiDescription: 'Crafted with passion and precision, this exquisite silk scarf showcases the rich heritage of Rajasthani textile art. Each thread tells a story of generations of craftsmanship.',
        views: 342,
        likes: 89
      },
      {
        id: '2',
        name: 'Blue Pottery Vase',
        description: 'Beautiful hand-painted blue pottery vase with traditional floral motifs.',
        price: 1800,
        currency: 'INR',
        mainImage: '/api/placeholder/400/400',
        category: 'Home Decor',
        inStock: true,
        artisan: {
          name: 'Rahul Kumar',
          location: 'Jaipur, Rajasthan',
          craftType: 'Pottery',
          avatar: '/api/placeholder/50/50',
          rating: 4.6
        },
        tags: ['pottery', 'blue pottery', 'hand-painted', 'decorative'],
        aiDescription: 'A stunning piece of Jaipur\'s famous blue pottery, handcrafted using traditional techniques passed down through generations.',
        views: 256,
        likes: 67
      },
      {
        id: '3',
        name: 'Embroidered Cotton Bag',
        description: 'Stylish cotton bag with intricate mirror work and colorful embroidery.',
        price: 1200,
        currency: 'INR',
        mainImage: '/api/placeholder/400/400',
        category: 'Bags',
        inStock: true,
        artisan: {
          name: 'Anita Patel',
          location: 'Gujarat',
          craftType: 'Embroidery',
          avatar: '/api/placeholder/50/50',
          rating: 4.9
        },
        tags: ['embroidery', 'mirror work', 'cotton', 'handbag'],
        aiDescription: 'Vibrant and functional, this embroidered bag combines traditional Gujarati craftsmanship with modern utility.',
        views: 189,
        likes: 45
      },
      {
        id: '4',
        name: 'Tribal Silver Necklace',
        description: 'Authentic tribal silver necklace with intricate filigree work.',
        price: 3500,
        currency: 'INR',
        mainImage: '/api/placeholder/400/400',
        category: 'Jewelry',
        inStock: true,
        artisan: {
          name: 'Suresh Reddy',
          location: 'Hyderabad, Telangana',
          craftType: 'Silver Jewelry',
          avatar: '/api/placeholder/50/50',
          rating: 4.7
        },
        tags: ['silver', 'tribal', 'filigree', 'handmade'],
        aiDescription: 'An exquisite piece of tribal silver jewelry, showcasing the ancient art of filigree work with contemporary design elements.',
        views: 412,
        likes: 103
      },
      {
        id: '5',
        name: 'Madhubani Painting',
        description: 'Traditional Madhubani folk art painting depicting nature and mythology.',
        price: 2800,
        currency: 'INR',
        mainImage: '/api/placeholder/400/400',
        category: 'Art',
        inStock: true,
        artisan: {
          name: 'Meena Devi',
          location: 'Bihar',
          craftType: 'Madhubani Painting',
          avatar: '/api/placeholder/50/50',
          rating: 5.0
        },
        tags: ['madhubani', 'painting', 'folk art', 'traditional'],
        aiDescription: 'A vibrant Madhubani painting that brings to life the rich cultural heritage of Bihar through intricate patterns and natural dyes.',
        views: 567,
        likes: 134
      },
      {
        id: '6',
        name: 'Bamboo Craft Basket',
        description: 'Eco-friendly bamboo basket with traditional weaving patterns.',
        price: 800,
        currency: 'INR',
        mainImage: '/api/placeholder/400/400',
        category: 'Home Decor',
        inStock: true,
        artisan: {
          name: 'Ramesh Yadav',
          location: 'Assam',
          craftType: 'Bamboo Craft',
          avatar: '/api/placeholder/50/50',
          rating: 4.5
        },
        tags: ['bamboo', 'eco-friendly', 'handwoven', 'traditional'],
        aiDescription: 'Sustainable and beautiful, this bamboo basket represents the perfect harmony between traditional craftsmanship and environmental consciousness.',
        views: 178,
        likes: 38
      }
    ];

    setProducts(mockProducts);
    setFilteredProducts(mockProducts);
  }, []);

  // Filter products based on search and filters
  useEffect(() => {
    let filtered = products;

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Location filter
    if (selectedLocation !== 'all') {
      filtered = filtered.filter(product => 
        product.artisan.location.toLowerCase().includes(selectedLocation.toLowerCase())
      );
    }

    // Price range filter
    if (priceRange !== 'all') {
      const [min, max] = priceRange.split('-').map(Number);
      filtered = filtered.filter(product => {
        if (max) {
          return product.price >= min && product.price <= max;
        }
        return product.price >= min;
      });
    }

    setFilteredProducts(filtered);
  }, [products, searchTerm, selectedCategory, selectedLocation, priceRange]);

  const categories = ['all', 'Accessories', 'Home Decor', 'Bags', 'Jewelry', 'Art'];
  const locations = ['all', 'Rajasthan', 'Gujarat', 'Telangana', 'Bihar', 'Assam'];
  const priceRanges = [
    { value: 'all', label: 'All Prices' },
    { value: '0-1000', label: 'Under ₹1,000' },
    { value: '1000-2000', label: '₹1,000 - ₹2,000' },
    { value: '2000-3000', label: '₹2,000 - ₹3,000' },
    { value: '3000', label: 'Above ₹3,000' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">KalaConnect AI</h1>
              <Badge variant="outline" className="ml-3">Artisan Marketplace</Badge>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="outline" size="sm">
                <Heart className="h-4 w-4 mr-2" />
                Favorites
              </Button>
              <Button size="sm">
                <ShoppingCart className="h-4 w-4 mr-2" />
                Cart
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="Search products, artisans, or crafts..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex gap-4">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Category" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((category) => (
                    <SelectItem key={category} value={category}>
                      {category === 'all' ? 'All Categories' : category}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location === 'all' ? 'All Locations' : location}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={priceRange} onValueChange={setPriceRange}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  {priceRanges.map((range) => (
                    <SelectItem key={range.value} value={range.value}>
                      {range.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>

        {/* Results Info */}
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="hover:shadow-lg transition-shadow duration-300 group">
              <div className="aspect-square bg-gray-200 rounded-t-lg relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-2 right-2 flex gap-2">
                  <Button size="sm" variant="secondary" className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
              </div>
              
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="flex items-center">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm ml-1">{product.artisan.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">•</span>
                      <span className="text-sm text-gray-500">{product.views} views</span>
                    </div>
                  </div>
                  <Badge variant="outline">{product.category}</Badge>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center gap-2 mb-3">
                  <div className="w-6 h-6 bg-gray-300 rounded-full"></div>
                  <div>
                    <p className="text-sm font-medium">{product.artisan.name}</p>
                    <div className="flex items-center text-xs text-gray-500">
                      <MapPin className="h-3 w-3 mr-1" />
                      {product.artisan.location}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-2xl font-bold text-orange-600">₹{product.price}</p>
                    <p className="text-xs text-gray-500">{product.currency}</p>
                  </div>
                  <div className="flex gap-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="outline">
                          <MessageCircle className="h-4 w-4" />
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-md">
                        <DialogHeader>
                          <DialogTitle>Contact {product.artisan.name}</DialogTitle>
                          <DialogDescription>
                            Send a message to the artisan about {product.name}
                          </DialogDescription>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <label className="text-sm font-medium">Your Message</label>
                            <textarea
                              className="w-full mt-1 p-2 border rounded-md"
                              rows={4}
                              placeholder={`Hi ${product.artisan.name}, I'm interested in your ${product.name}...`}
                            />
                          </div>
                          <Button className="w-full">Send Message</Button>
                        </div>
                      </DialogContent>
                    </Dialog>
                    
                    <Button size="sm">
                      <ShoppingCart className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* No Results */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-4">
              <Search className="h-12 w-12 mx-auto" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500">Try adjusting your search or filters</p>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">KalaConnect AI</h3>
              <p className="text-gray-400">
                Empowering Indian artisans with AI-powered tools for digital growth.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Artisans</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Join as Artisan</li>
                <li>AI Tools</li>
                <li>Success Stories</li>
                <li>Resources</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Buyers</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Browse Products</li>
                <li>Find Artisans</li>
                <li>Custom Orders</li>
                <li>Gift Ideas</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 KalaConnect AI. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}