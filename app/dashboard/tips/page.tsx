'use client';

import { useEffect, useState } from 'react';
import { tipsAPI } from '@/lib/api';

export default function TipsPage() {
  const [tips, setTips] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTips();
  }, []);

  const loadTips = async () => {
    try {
      const data = await tipsAPI.getAll();
      setTips(data);
    } catch (error) {
      console.error('Error loading tips:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure?')) return;
    try {
      await tipsAPI.delete(id);
      alert('Tip deleted!');
      loadTips();
    } catch (error) {
      alert('Failed to delete');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Travel Tips</h1>
        <p className="text-gray-600 mt-2">{tips.length} tips available</p>
      </div>

      <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Title</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Date</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Rating</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Comments</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {tips.map((tip) => (
              <tr key={tip.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">{tip.title}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{tip.date}</td>
                <td className="px-6 py-4 text-sm text-gray-500">⭐ {tip.rating}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{tip.comments}</td>
                <td className="px-6 py-4 text-sm">
                  <button onClick={() => handleDelete(tip.id)} className="text-red-600 hover:text-red-800 font-medium">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
