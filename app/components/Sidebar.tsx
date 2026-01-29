'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Sidebar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  const navItems = [
    { name: 'Dashboard', path: '/dashboard' },
    { name: 'Posts', path: '/dashboard/posts' },
    { name: 'Destinations', path: '/dashboard/destinations' },
    { name: 'Tips', path: '/dashboard/tips' },
    { name: 'Categories', path: '/dashboard/categories' },
    { name: 'Subscribers', path: '/dashboard/subscribers' },
    { name: 'Contacts', path: '/dashboard/contacts' },
    { name: 'Settings', path: '/dashboard/settings' },
  ];

  return (
    <aside className="w-64 min-h-screen fixed left-0 top-0 border-r z-40" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E5E5' }}>
      <div className="p-6 border-b" style={{ borderColor: '#E5E5E5' }}>
        <div className="flex items-center gap-2 mb-1">
          <div className="w-5 h-5 flex items-center justify-center rounded-sm" style={{ backgroundColor: '#111111' }}>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
              <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
              <line x1="12" y1="22.08" x2="12" y2="12"></line>
            </svg>
          </div>
          <span className="font-bold text-sm tracking-tight" style={{ color: '#111111' }}>
            TRAVEL BLOG
          </span>
        </div>
        <p className="text-xs font-medium tracking-wide" style={{ color: '#737373' }}>Admin System</p>
      </div>
      
      <nav className="p-4">
        <ul className="space-y-0.5">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link
                href={item.path}
                className={`flex items-center px-3 py-2.5 rounded-lg text-xs font-medium tracking-tight transition-all duration-200 ${
                  isActive(item.path)
                    ? 'bg-obsidian/5 font-semibold'
                    : 'hover:bg-obsidian/[0.02]'
                }`}
                style={{ 
                  color: isActive(item.path) ? '#111111' : '#737373',
                  borderLeft: isActive(item.path) ? '2px solid #111111' : '2px solid transparent',
                  paddingLeft: isActive(item.path) ? 'calc(0.75rem - 2px)' : '0.75rem'
                }}
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-4 border-t" style={{ borderColor: '#E5E5E5' }}>
        <Link
          href="http://localhost:3000"
          target="_blank"
          className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-medium tracking-tight transition-all duration-200 border"
          style={{ 
            backgroundColor: '#FFFFFF',
            color: '#111111',
            borderColor: '#E5E5E5'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#F5F5F5';
            e.currentTarget.style.borderColor = '#111111';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = '#FFFFFF';
            e.currentTarget.style.borderColor = '#E5E5E5';
          }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
            <polyline points="15 3 21 3 21 9"></polyline>
            <line x1="10" y1="14" x2="21" y2="3"></line>
          </svg>
          View Website
        </Link>
      </div>
    </aside>
  );
}
