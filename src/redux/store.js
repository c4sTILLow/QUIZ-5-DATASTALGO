import { configureStore } from '@reduxjs/toolkit';
import userAuthReducer from './slices/userAuthSlice';
import conversationsReducer from './slices/conversationsSlice';

export const store = configureStore({
  reducer: {
    userAuth: userAuthReducer,
    conversations: conversationsReducer,
  },
  devTools: process.env.NODE_ENV !== 'production',
});

export default store;
