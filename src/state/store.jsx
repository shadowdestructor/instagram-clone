import { configureStore } from '@reduxjs/toolkit';
import feedReducer from './feedSlice';
import userReducer from './userSlice';
import notificationsReducer from './notificationsSlice';
import reelsReducer from './reelsSlice';

export const store = configureStore({
  reducer: {
    feed: feedReducer,
    user: userReducer,
    notifications: notificationsReducer,
    reels: reelsReducer,
  },
});
