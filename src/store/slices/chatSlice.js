import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../../services/api';

// Async thunks
export const fetchMessages = createAsyncThunk(
  'chat/fetchMessages',
  async (conversationId, { rejectWithValue }) => {
    try {
      const response = await api.get(`/api/conversations/${conversationId}/messages/`);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch messages'
      );
    }
  }
);

export const sendMessage = createAsyncThunk(
  'chat/sendMessage',
  async ({ conversationId, content }, { rejectWithValue }) => {
    try {
      const response = await api.post(`/api/conversations/${conversationId}/messages/`, { content });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to send message'
      );
    }
  }
);

const initialState = {
  messages: [],
  loading: false,
  sending: false,
  error: null,
  score: 0,
  questionsAnswered: 0,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    clearMessages: (state) => {
      state.messages = [];
      state.error = null;
    },
    addMessageLocally: (state, action) => {
      state.messages.push(action.payload);
    },
    updateScore: (state, action) => {
      state.score = action.payload.score;
      state.questionsAnswered = action.payload.questionsAnswered;
    },
    resetScore: (state) => {
      state.score = 0;
      state.questionsAnswered = 0;
    },
    setAiTyping: (state, action) => {
      state.sending = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch messages
      .addCase(fetchMessages.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchMessages.fulfilled, (state, action) => {
        state.loading = false;
        state.messages = action.payload.messages || action.payload;
        if (action.payload.score !== undefined) {
          state.score = action.payload.score;
          state.questionsAnswered = action.payload.questionsAnswered || 0;
        }
      })
      .addCase(fetchMessages.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Send message
      .addCase(sendMessage.pending, (state) => {
        state.sending = true;
        state.error = null;
      })
      .addCase(sendMessage.fulfilled, (state, action) => {
        state.sending = false;
        // Add both user message and AI response
        if (action.payload.userMessage) {
          state.messages.push(action.payload.userMessage);
        }
        if (action.payload.aiMessage) {
          state.messages.push(action.payload.aiMessage);
        }
        if (action.payload.score !== undefined) {
          state.score = action.payload.score;
          state.questionsAnswered = action.payload.questionsAnswered || 0;
        }
      })
      .addCase(sendMessage.rejected, (state, action) => {
        state.sending = false;
        state.error = action.payload;
      });
  },
});

export const { 
  clearMessages, 
  addMessageLocally, 
  updateScore, 
  resetScore,
  setAiTyping 
} = chatSlice.actions;

export default chatSlice.reducer;
