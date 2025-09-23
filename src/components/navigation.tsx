'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/contexts/auth-context';
import { useRouter } from 'next/navigation';
import { Home, Package, Palette, BarChart3, MessageSquare, User, LogOut, ShoppingCart } from 'lucide-react';

export function Navigation() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, logout } = useAuth();

  const getNavigation = () => {
    if (!user) {
      return [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Gallery', href: '/gallery', icon: Palette },
      ];
    }

    if (user.role === 'BUYER') {
      return [
        { name: 'Home', href: '/', icon: Home },
        { name: 'Buyer Dashboard', href: '/buyer-dashboard', icon: ShoppingCart },
        { name: 'Gallery', href: '/gallery', icon: Palette },
        { name: 'Messages', href: '/messages', icon: MessageSquare },
      ];
    }

    // Default for ARTISAN and ADMIN
    return [
      { name: 'Home', href: '/', icon: Home },
      { name: 'Dashboard', href: '/dashboard', icon: Package },
      { name: 'Gallery', href: '/gallery', icon: Palette },
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
      { name: 'Messages', href: '/messages', icon: MessageSquare },
    ];
  };

  const navigation = getNavigation();

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <nav className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">KalaConnect AI</h1>
              <Badge variant="outline" className="ml-2">Beta</Badge>
            </Link>
            
            <div className="hidden md:flex space-x-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    isActive(item.href)
                      ? 'bg-orange-100 text-orange-700'
                      : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
                  }`}
                >
                  <item.icon className="h-4 w-4 mr-2" />
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {user ? (
              <>
                <Button variant="outline" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Profile
                </Button>
                <Button variant="outline" size="sm" onClick={() => {
                  logout();
                  router.push('/');
                }}>
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </>
            ) : (
              <Link href="/">
                <Button variant="outline" size="sm">
                  <User className="h-4 w-4 mr-2" />
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}