'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export const Sidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: '📊' },
    { href: '/dashboard/categories', label: 'Categories', icon: '📋' },
    { href: '/dashboard/products', label: 'Products', icon: '📦' },
  ];

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-black min-h-screen p-6">
      {/* Logo */}
      <div className="mb-8">
        <h1 className="text-xl font-bold text-white">Admin Panel</h1>
        <p className="text-gray-400 text-sm mt-1">Management System</p>
      </div>

      {/* Menu Items */}
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 group ${
              pathname === item.href 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25' 
                : 'text-gray-300 hover:bg-gray-800 hover:text-white hover:shadow-lg'
            }`}
          >
            <span className="text-lg mr-3 group-hover:scale-110 transition-transform">
              {item.icon}
            </span>
            <span className="font-medium">{item.label}</span>
            
            {/* Active indicator */}
            {pathname === item.href && (
              <div className="ml-auto w-2 h-2 bg-white rounded-full"></div>
            )}
          </Link>
        ))}
      </nav>

 
      
    </div>
  );
};