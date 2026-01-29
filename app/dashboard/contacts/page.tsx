'use client';

import { useEffect, useState } from 'react';
import { contactsAPI } from '@/lib/api';

export default function ContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedContact, setSelectedContact] = useState<any>(null);

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async () => {
    try {
      const data = await contactsAPI.getAll();
      setContacts(data);
    } catch (error) {
      console.error('Error loading contacts:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Delete this contact submission?')) return;
    try {
      await contactsAPI.delete(id);
      alert('Contact deleted!');
      setSelectedContact(null);
      loadContacts();
    } catch (error) {
      alert('Failed to delete');
    }
  };

  if (loading) {
    return <div className="flex items-center justify-center py-12"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
  }

  return (
    <div>
      <div className="mb-10">
        <h1 className="text-4xl font-semibold tracking-tight mb-2" style={{ color: '#111111' }}>
          Contact Submissions
        </h1>
        <p className="text-sm" style={{ color: '#737373' }}>
          {contacts.length} submissions received
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="premium-card rounded-xl overflow-hidden">
          <div className="p-5 border-b" style={{ backgroundColor: '#FAFAFA', borderColor: '#E5E5E5' }}>
            <h2 className="font-semibold text-sm tracking-tight" style={{ color: '#111111' }}>All Submissions</h2>
          </div>
          <div className="divide-y max-h-[600px] overflow-y-auto" style={{ borderColor: '#E5E5E5' }}>
            {contacts.map((contact) => (
              <div
                key={contact.id}
                onClick={() => setSelectedContact(contact)}
                className={`p-5 cursor-pointer transition-colors duration-150 ${selectedContact?.id === contact.id ? '' : ''}`}
                style={{ backgroundColor: selectedContact?.id === contact.id ? '#FAFAFA' : '#FFFFFF' }}
                onMouseEnter={(e) => {
                  if (selectedContact?.id !== contact.id) {
                    e.currentTarget.style.backgroundColor = '#F9F9F9';
                  }
                }}
                onMouseLeave={(e) => {
                  if (selectedContact?.id !== contact.id) {
                    e.currentTarget.style.backgroundColor = '#FFFFFF';
                  }
                }}
              >
                <div className="font-semibold text-sm mb-1" style={{ color: '#111111' }}>{contact.first_name} {contact.last_name}</div>
                <div className="text-xs font-mono mb-2" style={{ color: '#737373' }}>{contact.email}</div>
                <div className="text-sm font-medium mb-2" style={{ color: '#333333' }}>{contact.subject}</div>
                <div className="text-xs font-mono" style={{ color: '#737373' }}>{new Date(contact.submitted_at).toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="premium-card rounded-xl">
          {selectedContact ? (
            <div className="p-8">
              <h2 className="text-xl font-semibold tracking-tight mb-6" style={{ color: '#111111' }}>Message Details</h2>
              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold tracking-wide mb-1" style={{ color: '#737373' }}>NAME</label>
                  <p className="text-sm font-medium" style={{ color: '#111111' }}>{selectedContact.first_name} {selectedContact.last_name}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wide mb-1" style={{ color: '#737373' }}>EMAIL</label>
                  <p className="text-sm font-mono" style={{ color: '#111111' }}>{selectedContact.email}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wide mb-1" style={{ color: '#737373' }}>SUBJECT</label>
                  <p className="text-sm font-medium" style={{ color: '#111111' }}>{selectedContact.subject}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wide mb-1" style={{ color: '#737373' }}>MESSAGE</label>
                  <p className="text-sm whitespace-pre-wrap leading-relaxed" style={{ color: '#333333' }}>{selectedContact.message}</p>
                </div>
                <div>
                  <label className="block text-xs font-semibold tracking-wide mb-1" style={{ color: '#737373' }}>SUBMITTED</label>
                  <p className="text-sm font-mono" style={{ color: '#737373' }}>{new Date(selectedContact.submitted_at).toLocaleString()}</p>
                </div>
                <button
                  onClick={() => handleDelete(selectedContact.id)}
                  className="mt-6 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all duration-300 hover:opacity-80"
                  style={{ backgroundColor: '#DC2626', color: '#FFFFFF' }}
                >
                  Delete Submission
                </button>
              </div>
            </div>
          ) : (
            <div className="p-16 text-center text-sm" style={{ color: '#737373' }}>
              Select a contact to view full details
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
