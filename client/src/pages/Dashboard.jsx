import { useState, useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Link } from 'react-router-dom'
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Eye, 
  Heart, 
  MessageCircle, 
  PlusCircle, 
  Edit3, 
  Trash2,
  Calendar,
  Clock,
  Star,
  Award,
  Target,
  Zap
} from 'lucide-react'
import { fetchPosts } from '../store/slices/postsSlice'

const Dashboard = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const { posts, isLoading } = useSelector((state) => state.posts)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    dispatch(fetchPosts({ page: 1, limit: 10 }))
  }, [dispatch])

  const userPosts = posts.filter(post => post.author?._id === user?.id)

  const stats = [
    {
      title: 'Total Posts',
      value: userPosts.length,
      change: '+12%',
      icon: <Edit3 className="w-6 h-6" />,
      gradient: 'from-blue-500 to-cyan-500',
      bgGradient: 'from-blue-50 to-cyan-50'
    },
    {
      title: 'Total Views',
      value: userPosts.reduce((sum, post) => sum + (post.viewsCount || 0), 0),
      change: '+23%',
      icon: <Eye className="w-6 h-6" />,
      gradient: 'from-green-500 to-emerald-500',
      bgGradient: 'from-green-50 to-emerald-50'
    },
    {
      title: 'Total Likes',
      value: userPosts.reduce((sum, post) => sum + (post.likesCount || 0), 0),
      change: '+8%',
      icon: <Heart className="w-6 h-6" />,
      gradient: 'from-pink-500 to-rose-500',
      bgGradient: 'from-pink-50 to-rose-50'
    },
    {
      title: 'Comments',
      value: userPosts.reduce((sum, post) => sum + (post.commentsCount || 0), 0),
      change: '+15%',
      icon: <MessageCircle className="w-6 h-6" />,
      gradient: 'from-purple-500 to-indigo-500',
      bgGradient: 'from-purple-50 to-indigo-50'
    }
  ]

  const achievements = [
    { title: 'First Post', description: 'Published your first blog post', earned: true, icon: <Star className="w-5 h-5" /> },
    { title: 'Popular Writer', description: 'Reached 1000+ total views', earned: userPosts.reduce((sum, post) => sum + (post.viewsCount || 0), 0) >= 1000, icon: <TrendingUp className="w-5 h-5" /> },
    { title: 'Consistent Creator', description: 'Published 10+ posts', earned: userPosts.length >= 10, icon: <Target className="w-5 h-5" /> },
    { title: 'Community Favorite', description: 'Received 100+ likes', earned: userPosts.reduce((sum, post) => sum + (post.likesCount || 0), 0) >= 100, icon: <Award className="w-5 h-5" /> }
  ]

  const recentActivity = [
    { type: 'post', title: 'New post published', time: '2 hours ago', icon: <Edit3 className="w-4 h-4" /> },
    { type: 'like', title: 'Your post received 5 new likes', time: '4 hours ago', icon: <Heart className="w-4 h-4" /> },
    { type: 'comment', title: 'New comment on "Getting Started"', time: '6 hours ago', icon: <MessageCircle className="w-4 h-4" /> },
    { type: 'view', title: 'Your posts gained 50 new views', time: '1 day ago', icon: <Eye className="w-4 h-4" /> }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                Welcome back, {user?.username}! 👋
              </h1>
              <p className="text-lg text-gray-600">
                Here's what's happening with your blog today.
              </p>
            </div>
            <div className="mt-4 md:mt-0">
              <Link
                to="/create-post"
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
              >
                <PlusCircle className="w-5 h-5 mr-2" />
                Create New Post
              </Link>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div key={index} className={`relative p-6 rounded-2xl bg-gradient-to-br ${stat.bgGradient} border border-white/50 shadow-lg hover:shadow-xl transition-all duration-300 group`}>
              <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-r ${stat.gradient} text-white`}>
                    {stat.icon}
                  </div>
                  <span className="text-green-600 text-sm font-semibold bg-green-100 px-2 py-1 rounded-full">
                    {stat.change}
                  </span>
                </div>
                <div className="text-3xl font-bold text-gray-900 mb-1">
                  {stat.value.toLocaleString()}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.title}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Quick Actions */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-500" />
                Quick Actions
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Link
                  to="/create-post"
                  className="group p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 text-center"
                >
                  <PlusCircle className="w-8 h-8 text-gray-400 group-hover:text-blue-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-700 group-hover:text-blue-600">Write New Post</div>
                </Link>
                <Link
                  to="/analytics"
                  className="group p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-green-300 hover:bg-green-50 transition-all duration-300 text-center"
                >
                  <BarChart3 className="w-8 h-8 text-gray-400 group-hover:text-green-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-700 group-hover:text-green-600">View Analytics</div>
                </Link>
                <Link
                  to="/profile"
                  className="group p-4 rounded-xl border-2 border-dashed border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-all duration-300 text-center"
                >
                  <Users className="w-8 h-8 text-gray-400 group-hover:text-purple-500 mx-auto mb-2" />
                  <div className="font-semibold text-gray-700 group-hover:text-purple-600">Edit Profile</div>
                </Link>
              </div>
            </div>

            {/* Recent Posts */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900 flex items-center">
                  <Edit3 className="w-5 h-5 mr-2 text-blue-500" />
                  Your Recent Posts
                </h2>
                <Link to="/posts" className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                  View All
                </Link>
              </div>
              
              {isLoading ? (
                <div className="space-y-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                      <div className="h-3 bg-gray-200 rounded w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : userPosts.length > 0 ? (
                <div className="space-y-4">
                  {userPosts.slice(0, 5).map((post) => (
                    <div key={post._id} className="flex items-center justify-between p-4 rounded-xl hover:bg-gray-50 transition-colors">
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900 mb-1">{post.title}</h3>
                        <div className="flex items-center text-sm text-gray-500 space-x-4">
                          <span className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            {new Date(post.createdAt).toLocaleDateString()}
                          </span>
                          <span className="flex items-center">
                            <Eye className="w-4 h-4 mr-1" />
                            {post.viewsCount || 0}
                          </span>
                          <span className="flex items-center">
                            <Heart className="w-4 h-4 mr-1" />
                            {post.likesCount || 0}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Edit3 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500 mb-4">You haven't published any posts yet.</p>
                  <Link
                    to="/create-post"
                    className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <PlusCircle className="w-4 h-4 mr-2" />
                    Write Your First Post
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Achievements */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Award className="w-5 h-5 mr-2 text-yellow-500" />
                Achievements
              </h2>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className={`flex items-center p-3 rounded-xl ${achievement.earned ? 'bg-yellow-50 border border-yellow-200' : 'bg-gray-50 border border-gray-200'}`}>
                    <div className={`p-2 rounded-lg mr-3 ${achievement.earned ? 'bg-yellow-500 text-white' : 'bg-gray-300 text-gray-500'}`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className={`font-semibold ${achievement.earned ? 'text-yellow-800' : 'text-gray-500'}`}>
                        {achievement.title}
                      </div>
                      <div className={`text-sm ${achievement.earned ? 'text-yellow-600' : 'text-gray-400'}`}>
                        {achievement.description}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl shadow-lg p-6 border border-gray-100">
              <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center">
                <Clock className="w-5 h-5 mr-2 text-green-500" />
                Recent Activity
              </h2>
              <div className="space-y-4">
                {recentActivity.map((activity, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className="p-2 bg-gray-100 rounded-lg">
                      {activity.icon}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard