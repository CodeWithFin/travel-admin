'use client';

import { useEffect, useState } from 'react';
import { destinationsAPI } from '@/lib/api';

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadDestinations();
  }, []);

  const loadDestinations = async () => {
    try {
      const data = await destinationsAPI.getAll();
      setDestinations(data);
    } catch (error) {
      console.error('Error loading destinations:', error);
      alert('Failed to load destinations');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this destination?')) return;
    
    try {
      await destinationsAPI.delete(id);
      alert('Destination deleted successfully!');
      loadDestinations();
    } catch (error) {
      console.error('Error deleting destination:', error);
      alert('Failed to delete destination');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight mb-2" style={{ color: '#111111' }}>
          Destinations
        </h1>
        <p className="text-sm" style={{ color: '#737373' }}>
          {destinations.length} locations indexed
        </p>
      </div>

      <div className="premium-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b" style={{ backgroundColor: '#FAFAFA', borderColor: '#E5E5E5' }}>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>TITLE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>CONTINENT</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>LOCATION</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>DATE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>COMMENTS</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E5E5' }}>
              {destinations.map((dest) => (
                <tr key={dest.id} className="transition-colors duration-150" onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAFAFA'} onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFFFFF'}>
                  <td className="px-6 py-4 text-sm font-medium" style={{ color: '#111111' }}>{dest.title}</td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#737373' }}>{dest.continent}</td>
                  <td className="px-6 py-4 text-sm" style={{ color: '#737373' }}>{dest.location}</td>
                  <td className="px-6 py-4 text-sm font-mono" style={{ color: '#737373' }}>{dest.date}</td>
                  <td className="px-6 py-4 text-sm font-mono" style={{ color: '#737373' }}>{dest.comments}</td>
                  <td className="px-6 py-4 text-sm">
                    <button
                      onClick={() => handleDelete(dest.id)}
                      className="font-medium hover:opacity-70 transition-opacity"
                      style={{ color: '#DC2626' }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
