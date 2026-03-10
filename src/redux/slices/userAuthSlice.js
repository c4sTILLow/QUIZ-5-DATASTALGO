import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Helper to get users from localStorage
const getStoredUsers = () => {
  try {
    const users = localStorage.getItem('quiz_users');
    return users ? JSON.parse(users) : [];
  } catch {
    return [];
  }
};

// Helper to save users to localStorage
const saveUsers = (users) => {
  localStorage.setItem('quiz_users', JSON.stringify(users));
};

// Async thunks for login (using local storage)
export const loginUser = createAsyncThunk(
  'userAuth/login',
  async ({ username, password }, { rejectWithValue }) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = getStoredUsers();
    const user = users.find(u => u.username === username && u.password === password);
    
    if (!user) {
      return rejectWithValue('Invalid username or password');
    }
    
    // Create a fake token
    const token = btoa(`${username}:${Date.now()}`);
    
    // Save to localStorage
    localStorage.setItem('token', token);
    const userInfo = { username: user.username, email: user.email, id: user.username };
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    
    return { token, user: userInfo };
  }
);

// Async thunk for register (using local storage)
export const registerUser = createAsyncThunk(
  'userAuth/register',
  async ({ username, email, password }, { rejectWithValue }) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const users = getStoredUsers();
    
    // Check if username already exists
    if (users.find(u => u.username === username)) {
      return rejectWithValue('Username already exists');
    }
    
    // Check if email already exists
    if (users.find(u => u.email === email)) {
      return rejectWithValue('Email already exists');
    }
    
    // Validate password length
    if (password.length < 4) {
      return rejectWithValue('Password must be at least 4 characters');
    }
    
    // Save new user
    const newUser = { username, email, password };
    users.push(newUser);
    saveUsers(users);
    
    // Auto-login after registration
    const token = btoa(`${username}:${Date.now()}`);
    localStorage.setItem('token', token);
    const userInfo = { username, email, id: username };
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    
    return { token, user: userInfo };
  }
);

const initialState = {
  userInfo: null,
  token: null,
  loading: false,
  error: null,
  success: false,
};

const userAuthSlice = createSlice({
  name: 'userAuth',
  initialState,
  reducers: {
    logout: (state) => {
      state.userInfo = null;
      state.token = null;
      state.error = null;
      state.success = false;
      localStorage.removeItem('token');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('userInfo');
    },
    loadUserFromStorage: (state) => {
      const token = localStorage.getItem('token');
      const userInfo = localStorage.getItem('userInfo');
      if (token && userInfo) {
        state.token = token;
        state.userInfo = JSON.parse(userInfo);
      }
    },
    clearError: (state) => {
      state.error = null;
    },
    clearSuccess: (state) => {
      state.success = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Login cases
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload.user;
        state.token = action.payload.token;
        state.success = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Register cases
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(registerUser.fulfilled, (state, action) => {
        state.loading = false;
        state.userInfo = action.payload.user;
        state.token = action.payload.token;
        state.success = true;
      })
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { logout, loadUserFromStorage, clearError, clearSuccess } = userAuthSlice.actions;
export default userAuthSlice.reducer;
