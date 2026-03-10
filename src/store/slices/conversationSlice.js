import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Async thunks
export const fetchConversations = createAsyncThunk(
  'conversations/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await api.get('/api/conversations/');
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch conversations'
      );
    }
  }
);

export const createConversation = createAsyncThunk(
  'conversations/create',
  async (title, { rejectWithValue }) => {
    try {
      const response = await api.post('/api/conversations/', { title });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to create conversation'
      );
    }
  }
);

export const deleteConversation = createAsyncThunk(
  'conversations/delete',
  async (id, { rejectWithValue }) => {
    try {
      await api.delete(`/api/conversations/${id}/`);
      return id;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to delete conversation'
      );
    }
  }
);

const initialState = {
  conversations: [],
  currentConversation: null,
  loading: false,
  error: null,
};

const conversationSlice = createSlice({
  name: 'conversations',
  initialState,
  reducers: {
    setCurrentConversation: (state, action) => {
      state.currentConversation = action.payload;
    },
    clearCurrentConversation: (state) => {
      state.currentConversation = null;
    },
    addConversationLocally: (state, action) => {
      state.conversations.unshift(action.payload);
      state.currentConversation = action.payload;
    },
    updateConversationTitle: (state, action) => {
      const { id, title } = action.payload;
      const conversation = state.conversations.find(c => c.id === id);
      if (conversation) {
        conversation.title = title;
      }
      if (state.currentConversation?.id === id) {
        state.currentConversation.title = title;
      }
    },
    clearConversations: (state) => {
      state.conversations = [];
      state.currentConversation = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch conversations
      .addCase(fetchConversations.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchConversations.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = action.payload;
      })
      .addCase(fetchConversations.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create conversation
      .addCase(createConversation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations.unshift(action.payload);
        state.currentConversation = action.payload;
      })
      .addCase(createConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Delete conversation
      .addCase(deleteConversation.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteConversation.fulfilled, (state, action) => {
        state.loading = false;
        state.conversations = state.conversations.filter(c => c.id !== action.payload);
        if (state.currentConversation?.id === action.payload) {
          state.currentConversation = null;
        }
      })
      .addCase(deleteConversation.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { 
  setCurrentConversation, 
  clearCurrentConversation, 
  addConversationLocally,
  updateConversationTitle,
  clearConversations 
} = conversationSlice.actions;

export default conversationSlice.reducer;
