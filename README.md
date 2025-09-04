# BlogSpace - Professional Blogging Platform

A modern, full-stack blogging platform built with React, Node.js, Express, and MongoDB. Features rich-text editing, user authentication, image uploads, and a professional design.

## 🚀 Features

- **User Authentication**: JWT-based authentication with refresh tokens
- **Rich Text Editor**: Create beautiful posts with React Quill
- **Image Upload**: Cloudinary integration for image storage
- **Responsive Design**: Professional UI with Tailwind CSS
- **Search & Categories**: Advanced search and categorization
- **User Profiles**: Customizable user profiles with social links
- **Comments & Likes**: Interactive engagement features
- **Admin Dashboard**: Content management for administrators

## 🛠️ Tech Stack

### Backend
- Node.js & Express.js
- MongoDB with Mongoose
- JWT Authentication
- Cloudinary (Image Storage)
- Express Rate Limiting
- Input Validation

### Frontend
- React 18 with Vite
- Redux Toolkit for state management
- React Router for navigation
- Tailwind CSS for styling
- React Quill for rich text editing
- Lucide React for icons

## 📁 Project Structure

```
Blogging Website/
├── server/                 # Backend API
│   ├── config/            # Database & Cloudinary config
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Auth & validation middleware
│   ├── models/           # MongoDB models
│   ├── routes/           # API routes
│   └── server.js         # Main server file
├── client/               # Frontend React app
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── pages/        # Page components
│   │   ├── store/        # Redux store & slices
│   │   └── utils/        # API utilities
│   └── public/           # Static assets
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Blogging Website"
   ```

2. **Setup Backend**
   ```bash
   cd server
   npm install
   ```

3. **Setup Frontend**
   ```bash
   cd ../client
   npm install
   ```

4. **Environment Variables**
   
   Create `.env` file in the server directory:
   ```env
   PORT=5000
   MONGODB_URI=your-mongodb-connection-string
   JWT_SECRET=your-jwt-secret-key
   JWT_REFRESH_SECRET=your-refresh-token-secret
   JWT_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d
   
   CLOUDINARY_CLOUD_NAME=your-cloudinary-cloud-name
   CLOUDINARY_API_KEY=your-cloudinary-api-key
   CLOUDINARY_API_SECRET=your-cloudinary-api-secret
   
   NODE_ENV=development
   ```

5. **Start Development Servers**
   
   Backend (from server directory):
   ```bash
   npm run dev
   ```
   
   Frontend (from client directory):
   ```bash
   npm run dev
   ```

## 📱 Usage

1. **Register/Login**: Create an account or sign in
2. **Browse Posts**: Explore posts on the homepage
3. **Create Content**: Write and publish your own posts
4. **Engage**: Like and comment on posts
5. **Profile**: Customize your profile and manage your posts

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Refresh access token
- `GET /api/auth/profile` - Get user profile

### Posts
- `GET /api/posts` - Get all posts (with pagination)
- `GET /api/posts/:slug` - Get single post
- `POST /api/posts` - Create new post (auth required)
- `PUT /api/posts/:id` - Update post (auth required)
- `DELETE /api/posts/:id` - Delete post (auth required)
- `POST /api/posts/:id/like` - Toggle like on post (auth required)

## 🎨 Design Features

- **Professional UI**: Clean, modern design with Tailwind CSS
- **Responsive Layout**: Works perfectly on all devices
- **Interactive Elements**: Smooth animations and hover effects
- **Accessibility**: WCAG compliant design patterns
- **Dark Mode Ready**: Easy to implement dark theme

## 🔒 Security Features

- JWT authentication with refresh tokens
- Password hashing with bcrypt
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- Helmet.js security headers

## 📈 Performance

- Optimized database queries with indexing
- Image optimization with Cloudinary
- Lazy loading for better performance
- Redux for efficient state management
- Vite for fast development and builds

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- React team for the amazing framework
- Tailwind CSS for the utility-first CSS framework
- MongoDB team for the excellent database
- Cloudinary for image management services

---

**BlogSpace** - Where stories come to life! 🚀