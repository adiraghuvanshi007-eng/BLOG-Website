import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import api from '../../utils/api'

const initialState = {
  posts: [],
  currentPost: null,
  isLoading: false,
  error: null,
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
  },
}

export const fetchPosts = createAsyncThunk(
  'posts/fetchPosts',
  async ({ page = 1, search = '', category = '' }, { rejectWithValue }) => {
    try {
      const response = await api.get(`/posts?page=${page}&search=${search}&category=${category}`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response.data.message)
    }
  }
)

export const fetchPost = createAsyncThunk(
  'posts/fetchPost',
  async (slug, { rejectWithValue }) => {
    try {
      const response = await api.get(`/posts/${slug}`)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response.data.message)
    }
  }
)

export const createPost = createAsyncThunk(
  'posts/createPost',
  async (postData, { rejectWithValue }) => {
    try {
      const response = await api.post('/posts', postData)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response.data.message)
    }
  }
)

export const toggleLike = createAsyncThunk(
  'posts/toggleLike',
  async (postId, { rejectWithValue }) => {
    try {
      const response = await api.post(`/posts/${postId}/like`)
      return { postId, ...response.data }
    } catch (error) {
      return rejectWithValue(error.response.data.message)
    }
  }
)

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    clearCurrentPost: (state) => {
      state.currentPost = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch Posts
      .addCase(fetchPosts.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.isLoading = false
        state.posts = action.payload.posts
        state.pagination = action.payload.pagination
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Fetch Single Post
      .addCase(fetchPost.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPost.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentPost = action.payload.post
      })
      .addCase(fetchPost.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // Create Post
      .addCase(createPost.fulfilled, (state, action) => {
        state.posts.unshift(action.payload.post)
      })
      // Toggle Like
      .addCase(toggleLike.fulfilled, (state, action) => {
        const { postId, liked } = action.payload
        const post = state.posts.find(p => p._id === postId)
        if (post) {
          post.likesCount += liked ? 1 : -1
        }
        if (state.currentPost && state.currentPost._id === postId) {
          state.currentPost.likesCount += liked ? 1 : -1
        }
      })
  },
})

export const { clearCurrentPost, clearError } = postsSlice.actions
export default postsSlice.reducer