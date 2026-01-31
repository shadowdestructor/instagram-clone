import { configureStore } from '@reduxjs/toolkit';
import feedReducer from './feedSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    feed: feedReducer,
    user: userReducer,
  },
});
