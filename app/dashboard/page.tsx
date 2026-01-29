'use client';

import { useEffect, useState } from 'react';
import { postsAPI, destinationsAPI, tipsAPI, subscribersAPI, contactsAPI } from '@/lib/api';

export default function DashboardHome() {
  const [stats, setStats] = useState({
    posts: 0,
    destinations: 0,
    tips: 0,
    subscribers: 0,
    contacts: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const [posts, destinations, tips, subscriberCount, contacts] = await Promise.all([
        postsAPI.getAll(),
        destinationsAPI.getAll(),
        tipsAPI.getAll(),
        subscribersAPI.getCount(),
        contactsAPI.getAll(),
      ]);

      setStats({
        posts: posts.length,
        destinations: destinations.length,
        tips: tips.length,
        subscribers: subscriberCount.count || 0,
        contacts: contacts.length,
      });
    } catch (error) {
      console.error('Error loading stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const statCards = [
    { label: 'Total Posts', value: stats.posts, metric: 'Posts' },
    { label: 'Destinations', value: stats.destinations, metric: 'Locations' },
    { label: 'Travel Tips', value: stats.tips, metric: 'Guides' },
    { label: 'Subscribers', value: stats.subscribers, metric: 'Active' },
    { label: 'Contact Submissions', value: stats.contacts, metric: 'Pending' },
  ];

  return (
    <div>
      <div className="mb-12">
        <h1 className="text-4xl font-semibold tracking-tight mb-2" style={{ color: '#111111' }}>Dashboard</h1>
        <p className="text-sm" style={{ color: '#737373' }}>Content management overview</p>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="animate-spin rounded-full h-10 w-10 border-2 border-t-transparent" style={{ borderColor: '#111111', borderTopColor: 'transparent' }}></div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-12">
            {statCards.map((stat) => (
              <div key={stat.label} className="premium-card rounded-xl p-6">
                <div className="text-xs font-medium tracking-wide mb-3" style={{ color: '#737373' }}>
                  {stat.label}
                </div>
                <div className="text-3xl font-semibold tracking-tight" style={{ color: '#111111' }}>
                  {stat.value}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="premium-card rounded-xl p-8 mb-8">
            <h2 className="text-lg font-semibold tracking-tight mb-6" style={{ color: '#111111' }}>
              Quick Actions
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <a
                href="/dashboard/posts"
                className="flex flex-col gap-2 p-5 rounded-lg border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#111111';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#E5E5E5';
                }}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"></path>
                  <polyline points="14 2 14 8 20 8"></polyline>
                  <line x1="16" y1="13" x2="8" y2="13"></line>
                  <line x1="16" y1="17" x2="8" y2="17"></line>
                  <line x1="10" y1="9" x2="8" y2="9"></line>
                </svg>
                <div>
                  <p className="font-semibold text-sm mb-0.5" style={{ color: '#111111' }}>Create Post</p>
                  <p className="text-xs" style={{ color: '#737373' }}>Add new blog entry</p>
                </div>
              </a>
              
              <a
                href="/dashboard/destinations"
                className="flex flex-col gap-2 p-5 rounded-lg border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#111111'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E5E5E5'}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
                <div>
                  <p className="font-semibold text-sm mb-0.5" style={{ color: '#111111' }}>Destinations</p>
                  <p className="text-xs" style={{ color: '#737373' }}>Manage locations</p>
                </div>
              </a>
              
              <a
                href="/dashboard/subscribers"
                className="flex flex-col gap-2 p-5 rounded-lg border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#111111'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E5E5E5'}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2"></rect>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
                </svg>
                <div>
                  <p className="font-semibold text-sm mb-0.5" style={{ color: '#111111' }}>Subscribers</p>
                  <p className="text-xs" style={{ color: '#737373' }}>View newsletter list</p>
                </div>
              </a>
              
              <a
                href="/dashboard/contacts"
                className="flex flex-col gap-2 p-5 rounded-lg border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
                style={{ borderColor: '#E5E5E5', backgroundColor: '#FFFFFF' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#111111'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E5E5E5'}
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#111111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
                <div>
                  <p className="font-semibold text-sm mb-0.5" style={{ color: '#111111' }}>Contacts</p>
                  <p className="text-xs" style={{ color: '#737373' }}>View submissions</p>
                </div>
              </a>
            </div>
          </div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-xl p-8 text-white" style={{ backgroundColor: '#111111' }}>
              <h3 className="text-lg font-semibold mb-3 tracking-tight">Getting Started</h3>
              <p className="mb-6 leading-relaxed text-sm" style={{ color: 'rgba(255,255,255,0.7)' }}>
                Welcome to your content management system. Manage all aspects of your travel blog from this centralized interface.
              </p>
              <ul className="space-y-2.5 text-sm" style={{ color: 'rgba(255,255,255,0.8)' }}>
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  Create and edit blog posts
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  Manage destinations and tips
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  Track subscriber engagement
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-white">✓</span>
                  Handle contact submissions
                </li>
              </ul>
            </div>

            <div className="premium-card rounded-xl p-8">
              <h3 className="text-lg font-semibold mb-4 tracking-tight" style={{ color: '#111111' }}>
                System Resources
              </h3>
              <ul className="space-y-4">
                <li>
                  <a 
                    href="http://localhost:3000" 
                    target="_blank" 
                    className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity pb-2 border-b"
                    style={{ color: '#111111', borderColor: '#E5E5E5' }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                      <polyline points="15 3 21 3 21 9"></polyline>
                      <line x1="10" y1="14" x2="21" y2="3"></line>
                    </svg>
                    View Live Website
                  </a>
                </li>
                <li>
                  <a 
                    href="http://localhost:5000/api/health" 
                    target="_blank" 
                    className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity pb-2 border-b"
                    style={{ color: '#111111', borderColor: '#E5E5E5' }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
                    </svg>
                    API Health Status
                  </a>
                </li>
                <li>
                  <a 
                    href="/dashboard/settings" 
                    className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity pb-2 border-b"
                    style={{ color: '#111111', borderColor: '#E5E5E5' }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path>
                      <circle cx="12" cy="12" r="3"></circle>
                    </svg>
                    Configure Settings
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
