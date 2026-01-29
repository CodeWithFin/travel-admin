'use client';

import { useEffect, useState } from 'react';
import { subscribersAPI } from '@/lib/api';

export default function SubscribersPage() {
  const [subscribers, setSubscribers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscribers();
  }, []);

  const loadSubscribers = async () => {
    try {
      const data = await subscribersAPI.getAll();
      setSubscribers(data);
    } catch (error) {
      console.error('Error loading subscribers:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (email: string) => {
    if (!confirm(`Unsubscribe ${email}?`)) return;
    try {
      await subscribersAPI.delete(email);
      alert('Subscriber removed!');
      loadSubscribers();
    } catch (error) {
      alert('Failed to remove subscriber');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight mb-2" style={{ color: '#111111' }}>
          Newsletter Subscribers
        </h1>
        <p className="text-sm" style={{ color: '#737373' }}>
          {subscribers.length} active subscribers
        </p>
      </div>

      <div className="premium-card rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="border-b" style={{ backgroundColor: '#FAFAFA', borderColor: '#E5E5E5' }}>
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>EMAIL</th>
              <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>SUBSCRIBED DATE</th>
              <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>ACTIONS</th>
            </tr>
          </thead>
          <tbody className="divide-y" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E5E5' }}>
            {subscribers.map((sub) => (
              <tr key={sub.id} className="transition-colors duration-150" onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAFAFA'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFFFFF'}>
                <td className="px-6 py-4 text-sm font-mono" style={{ color: '#111111' }}>{sub.email}</td>
                <td className="px-6 py-4 text-sm font-mono" style={{ color: '#737373' }}>{new Date(sub.subscribed_at).toLocaleDateString()}</td>
                <td className="px-6 py-4 text-sm">
                  <button onClick={() => handleDelete(sub.email)} className="font-medium hover:opacity-70 transition-opacity" style={{ color: '#DC2626' }}>Remove</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
