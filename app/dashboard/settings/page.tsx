'use client';

import { useEffect, useState } from 'react';
import { settingsAPI } from '@/lib/api';

export default function SettingsPage() {
  const [settings, setSettings] = useState<any>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      const data = await settingsAPI.getAll();
      setSettings(data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async (key: string, value: string) => {
    try {
      await settingsAPI.save({ key, value });
      alert('Setting updated!');
      loadSettings();
    } catch (error) {
      alert('Failed to update setting');
    }
  };

  if (loading) return <div className="flex items-center justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight mb-2" style={{ color: '#111111' }}>
          Site Settings
        </h1>
        <p className="text-sm" style={{ color: '#737373' }}>
          Configure global parameters
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="premium-card rounded-xl p-8">
          <h2 className="text-lg font-semibold tracking-tight mb-6" style={{ color: '#111111' }}>Travel Stats</h2>
          <div className="space-y-5">
            <div>
              <label className="block text-xs font-semibold tracking-wide mb-2" style={{ color: '#737373' }}>COUNTRIES COUNT</label>
              <input
                type="text"
                defaultValue={settings.countries_count || '70'}
                onBlur={(e) => handleSave('countries_count', e.target.value)}
                className="w-full px-4 py-3 border rounded-lg text-sm font-mono focus:outline-none transition-all duration-200"
                style={{ borderColor: '#E5E5E5', color: '#111111' }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#111111'}
              />
            </div>
            <div>
              <label className="block text-xs font-semibold tracking-wide mb-2" style={{ color: '#737373' }}>CITIES COUNT</label>
              <input
                type="text"
                defaultValue={settings.cities_count || '1036'}
                onBlur={(e) => handleSave('cities_count', e.target.value)}
                className="w-full px-4 py-3 border rounded-lg text-sm font-mono focus:outline-none transition-all duration-200"
                style={{ borderColor: '#E5E5E5', color: '#111111' }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#111111'}
              />
            </div>
          </div>
        </div>

        <div className="premium-card rounded-xl p-8">
          <h2 className="text-lg font-semibold tracking-tight mb-6" style={{ color: '#111111' }}>Site Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
              <input
                type="text"
                defaultValue={settings.site_name || 'Red Explorers'}
                onBlur={(e) => handleSave('site_name', e.target.value)}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Site Description</label>
              <textarea
                defaultValue={settings.site_description || ''}
                onBlur={(e) => handleSave('site_description', e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border rounded-lg"
              />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm border p-6">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Newsletter</h2>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Subscriber Count Display</label>
            <input
              type="text"
              defaultValue={settings.subscriber_count || '98641'}
              onBlur={(e) => handleSave('subscriber_count', e.target.value)}
              className="w-full px-4 py-2 border rounded-lg"
            />
            <p className="text-sm text-gray-500 mt-2">This is the count shown on the website</p>
          </div>
        </div>

        <div className="rounded-xl p-8 text-white" style={{ backgroundColor: '#111111' }}>
          <h2 className="text-lg font-semibold mb-3 tracking-tight">Auto-Save Enabled</h2>
          <p className="text-sm leading-relaxed" style={{ color: 'rgba(255,255,255,0.7)' }}>
            Settings are automatically saved when you change them. Visit your website to verify the changes are reflected.
          </p>
        </div>
      </div>
    </div>
  );
}
