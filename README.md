# 🎛️ Travel Blog Admin Dashboard

A modern, intuitive admin dashboard for managing your travel blog content. Built with Next.js 16 and Tailwind CSS.

## 🌟 Features

- **Dashboard Overview** - Statistics and quick actions
- **Content Management:**
  - 📝 Blog Posts (Create, Edit, Delete)
  - 🗺️ Destinations Management
  - 💡 Travel Tips
  - 🏷️ Categories
  - 🛍️ Products
  - 💬 Testimonials
- **User Management:**
  - 📧 Newsletter Subscribers
  - 📞 Contact Submissions
- **Media & Social:**
  - 🖼️ Gallery Images
  - 📱 Social Media Stats
- **Site Configuration:**
  - ⚙️ Global Settings

## 🚀 Quick Start

### Prerequisites

- Backend API running at `http://localhost:5000`
- Node.js v18+

### Installation

```bash
# Navigate to admin directory
cd travel-blog-admin

# Install dependencies
npm install

# Start development server
npm run dev
```

The admin dashboard will be available at: **http://localhost:3001**

## 🔧 Configuration

The dashboard connects to your backend API. Make sure your `.env.local` is configured:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

## 📊 Dashboard Pages

### 🏠 Dashboard Home (`/dashboard`)
- Overview statistics
- Quick action buttons
- Recent activity

### 📝 Posts (`/dashboard/posts`)
- Create new blog posts
- Edit existing posts
- Delete posts
- Set featured posts
- Manage categories

### 🗺️ Destinations (`/dashboard/destinations`)
- View all destinations
- Filter by continent
- Manage destination data

### 💡 Tips (`/dashboard/tips`)
- Travel tips management
- Rating system
- View comments

### 🏷️ Categories (`/dashboard/categories`)
- Create/edit categories
- Update post counts
- Delete categories

### 📧 Subscribers (`/dashboard/subscribers`)
- View all newsletter subscribers
- Remove subscribers
- See subscription dates

### 📞 Contacts (`/dashboard/contacts`)
- View contact form submissions
- Read messages
- Delete submissions

### ⚙️ Settings (`/dashboard/settings`)
- Update site statistics (countries, cities)
- Configure site information
- Manage global settings

## 🎨 UI Features

- **Responsive Design** - Works on desktop and tablet
- **Modern Interface** - Clean, intuitive design
- **Real-time Updates** - See changes immediately
- **Error Handling** - User-friendly error messages
- **Loading States** - Smooth loading animations

## 🔐 Security Notes

**Important:** This is a basic admin dashboard without authentication. For production use, you should:

1. Add authentication (login system)
2. Implement role-based access control
3. Secure API endpoints
4. Add HTTPS
5. Implement rate limiting

### Adding Authentication (Future Enhancement)

Consider using:
- NextAuth.js
- JWT tokens
- OAuth providers
- Session management

## 📱 Usage Tips

### Managing Posts

1. Click "Posts" in sidebar
2. Click "+ Create Post" button
3. Fill in the form:
   - Title (required)
   - Content and excerpt
   - Date and location
   - Select category
   - Image URL
   - Featured checkbox
4. Click "Create Post"

### Managing Subscribers

1. Navigate to "Subscribers"
2. View all email addresses
3. Click "Remove" to unsubscribe
4. See subscription dates

### Viewing Contacts

1. Go to "Contacts"
2. Click on any submission to view details
3. Read the full message
4. Delete if needed

### Updating Settings

1. Open "Settings" page
2. Edit any field
3. Values auto-save when you tab out
4. Check your website to see changes

## 🛠️ Development

### Running Locally

```bash
npm run dev  # Start on port 3001
```

### Building for Production

```bash
npm run build
npm start
```

### Project Structure

```
travel-blog-admin/
├── app/
│   ├── components/
│   │   └── Sidebar.tsx        # Navigation sidebar
│   ├── dashboard/
│   │   ├── page.tsx           # Dashboard home
│   │   ├── posts/
│   │   ├── destinations/
│   │   ├── tips/
│   │   ├── categories/
│   │   ├── subscribers/
│   │   ├── contacts/
│   │   └── settings/
│   ├── layout.tsx
│   ├── page.tsx
│   └── globals.css
├── lib/
│   └── api.ts                 # API client
├── .env.local
├── package.json
└── README.md
```

## 🔗 Related Services

- **Frontend Website:** http://localhost:3000
- **Backend API:** http://localhost:5000
- **Admin Dashboard:** http://localhost:3001 (this app)

## 🐛 Troubleshooting

### Admin won't connect to API

1. Verify backend is running at `http://localhost:5000`
2. Check `.env.local` has correct `NEXT_PUBLIC_API_URL`
3. Open browser console for errors

### Can't create/edit content

1. Check backend is running
2. Verify API endpoints in browser: `http://localhost:5000/api/health`
3. Check for CORS issues in console

### Changes not showing on website

1. Hard refresh the frontend (Ctrl+F5 or Cmd+Shift+R)
2. Verify data was saved (check backend logs)
3. Check API response in Network tab

## 📚 API Integration

All API calls are handled through `/lib/api.ts`:

```typescript
// Example: Creating a post
await postsAPI.create({
  title: 'My New Post',
  location: 'Paris',
  // ... other fields
});

// Example: Deleting a subscriber
await subscribersAPI.delete('email@example.com');
```

## 🎯 Features Roadmap

### Current Features ✅
- Dashboard overview
- Full CRUD for posts
- View/delete for other content
- Settings management
- Responsive design

### Planned Features 🚧
- Authentication system
- Image upload functionality
- Rich text editor for posts
- Bulk operations
- Search and filtering
- Analytics and reporting
- Email notifications
- User roles and permissions

## 💡 Tips

1. **Quick Navigation:** Use the sidebar to jump between sections
2. **View Website:** Click "View Website" at bottom of sidebar
3. **Auto-save:** Settings save automatically when you change them
4. **Confirmation:** Deletes always ask for confirmation

## 🤝 Support

For issues or questions:
1. Check the main project README
2. Verify backend is running
3. Check browser console for errors

## 📄 License

ISC

---

**Admin Dashboard Port:** 3001  
**Built with:** Next.js 16, React 19, Tailwind CSS 4  
**API:** Express.js + Neon PostgreSQL

Enjoy managing your travel blog! 🌍✈️
# travel-admin
