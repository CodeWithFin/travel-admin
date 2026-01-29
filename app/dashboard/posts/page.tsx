'use client';

import { useEffect, useState } from 'react';
import { postsAPI, categoriesAPI } from '@/lib/api';

export default function PostsPage() {
  const [posts, setPosts] = useState<any[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingPost, setEditingPost] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    date: '',
    category_id: '',
    location: '',
    comments: 0,
    image_url: '',
    is_featured: false,
    post_type: 'standard',
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [postsData, categoriesData] = await Promise.all([
        postsAPI.getAll(),
        categoriesAPI.getAll(),
      ]);
      setPosts(postsData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Error loading data:', error);
      alert('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingPost) {
        await postsAPI.update(editingPost.id, formData);
        alert('Post updated successfully!');
      } else {
        await postsAPI.create(formData);
        alert('Post created successfully!');
      }
      setShowForm(false);
      setEditingPost(null);
      resetForm();
      loadData();
    } catch (error) {
      console.error('Error saving post:', error);
      alert('Failed to save post');
    }
  };

  const handleEdit = (post: any) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt || '',
      content: post.content || '',
      date: post.date,
      category_id: post.category_id || '',
      location: post.location,
      comments: post.comments,
      image_url: post.image_url,
      is_featured: post.is_featured,
      post_type: post.post_type,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this post?')) return;
    
    try {
      await postsAPI.delete(id);
      alert('Post deleted successfully!');
      loadData();
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post');
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      excerpt: '',
      content: '',
      date: '',
      category_id: '',
      location: '',
      comments: 0,
      image_url: '',
      is_featured: false,
      post_type: 'standard',
    });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-10 w-10 border-b-2" style={{ borderColor: '#111111' }}></div>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight mb-2" style={{ color: '#111111' }}>
            Blog Posts
          </h1>
          <p className="text-sm" style={{ color: '#737373' }}>
            Manage and publish content
          </p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditingPost(null);
            resetForm();
          }}
          className="px-6 py-3 rounded-lg text-sm font-semibold tracking-tight transition-all duration-300 hover:scale-105 hover:shadow-lg"
          style={{ backgroundColor: '#111111', color: '#FFFFFF' }}
        >
          + Create Post
        </button>
      </div>

      {showForm && (
        <div className="premium-card rounded-xl p-8 mb-10">
          <h2 className="text-xl font-semibold tracking-tight mb-6" style={{ color: '#111111' }}>
            {editingPost ? 'Edit Post' : 'Create New Post'}
          </h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-xs font-medium tracking-wide mb-2" style={{ color: '#737373' }}>
                TITLE *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                className="w-full px-4 py-3 border rounded-lg text-sm focus:outline-none transition-all duration-200"
                style={{ borderColor: '#E5E5E5', color: '#111111' }}
                onFocus={(e) => e.currentTarget.style.borderColor = '#111111'}
                onBlur={(e) => e.currentTarget.style.borderColor = '#E5E5E5'}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Excerpt</label>
              <textarea
                value={formData.excerpt}
                onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })}
                rows={3}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Content</label>
              <textarea
                value={formData.content}
                onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                rows={5}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Date *</label>
                <input
                  type="text"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                  placeholder="e.g., Mar 15, 2017"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category_id}
                  onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select category</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Location *</label>
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Comments</label>
                <input
                  type="number"
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: parseInt(e.target.value) || 0 })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Image URL *</label>
              <input
                type="url"
                required
                value={formData.image_url}
                onChange={(e) => setFormData({ ...formData, image_url: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Post Type</label>
                <select
                  value={formData.post_type}
                  onChange={(e) => setFormData({ ...formData, post_type: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="standard">Standard</option>
                  <option value="video">Video</option>
                </select>
              </div>

              <div className="flex items-center pt-8">
                <input
                  type="checkbox"
                  id="featured"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <label htmlFor="featured" className="ml-2 text-sm font-medium text-gray-700">
                  Featured Post
                </label>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="px-6 py-3 rounded-lg text-sm font-semibold tracking-tight transition-all duration-300 hover:scale-105 hover:shadow-lg"
                style={{ backgroundColor: '#111111', color: '#FFFFFF' }}
              >
                {editingPost ? 'Update Post' : 'Create Post'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowForm(false);
                  setEditingPost(null);
                  resetForm();
                }}
                className="px-6 py-3 rounded-lg text-sm font-medium tracking-tight transition-all duration-200 border"
                style={{ backgroundColor: '#FFFFFF', color: '#111111', borderColor: '#E5E5E5' }}
                onMouseEnter={(e) => e.currentTarget.style.borderColor = '#111111'}
                onMouseLeave={(e) => e.currentTarget.style.borderColor = '#E5E5E5'}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Posts List */}
      <div className="premium-card rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="border-b" style={{ backgroundColor: '#FAFAFA', borderColor: '#E5E5E5' }}>
              <tr>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>TITLE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>DATE</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>CATEGORY</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>LOCATION</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>COMMENTS</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>STATUS</th>
                <th className="px-6 py-4 text-left text-xs font-semibold tracking-wide" style={{ color: '#737373' }}>ACTIONS</th>
              </tr>
            </thead>
            <tbody className="divide-y" style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E5E5' }}>
              {posts.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-6 py-16 text-center text-sm" style={{ color: '#737373' }}>
                    No posts found. Create your first post to get started.
                  </td>
                </tr>
              ) : (
                posts.map((post) => (
                  <tr key={post.id} className="transition-colors duration-150" style={{ backgroundColor: '#FFFFFF' }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#FAFAFA'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#FFFFFF'}>
                    <td className="px-6 py-4 text-sm font-medium" style={{ color: '#111111' }}>{post.title}</td>
                    <td className="px-6 py-4 text-sm font-mono" style={{ color: '#737373' }}>{post.date}</td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#737373' }}>{post.category_name || 'N/A'}</td>
                    <td className="px-6 py-4 text-sm" style={{ color: '#737373' }}>{post.location}</td>
                    <td className="px-6 py-4 text-sm font-mono" style={{ color: '#737373' }}>{post.comments}</td>
                    <td className="px-6 py-4 text-sm">
                      {post.is_featured ? (
                        <span className="px-2.5 py-1 text-xs font-semibold rounded-md tracking-tight" style={{ backgroundColor: '#111111', color: '#FFFFFF' }}>
                          Featured
                        </span>
                      ) : (
                        <span className="px-2.5 py-1 text-xs font-medium rounded-md" style={{ backgroundColor: '#FAFAFA', color: '#737373' }}>
                          Regular
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-sm space-x-3">
                      <button
                        onClick={() => handleEdit(post)}
                        className="font-medium hover:opacity-70 transition-opacity"
                        style={{ color: '#111111' }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(post.id)}
                        className="font-medium hover:opacity-70 transition-opacity"
                        style={{ color: '#DC2626' }}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
