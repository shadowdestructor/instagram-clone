import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  notifications: [
    {
      id: '1',
      type: 'like',
      username: 'traveler',
      avatar: 'https://i.pravatar.cc/150?u=traveler',
      postId: '1',
      timestamp: '2h',
      read: false,
    },
    {
      id: '2',
      type: 'follow',
      username: 'tech_guru',
      avatar: 'https://i.pravatar.cc/150?u=tech',
      timestamp: '5h',
      read: true,
    },
    {
      id: '3',
      type: 'comment',
      username: 'foodie',
      avatar: 'https://i.pravatar.cc/150?u=food',
      postId: '1',
      text: 'Great work! 🔥',
      timestamp: '1d',
      read: true,
    },
  ],
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    markAsRead: (state, action) => {
      const notification = state.notifications.find(n => n.id === action.payload);
      if (notification) {
        notification.read = true;
      }
    },
    markAllAsRead: (state) => {
      state.notifications.forEach(n => n.read = true);
    },
  },
});

export const { markAsRead, markAllAsRead } = notificationsSlice.actions;
export default notificationsSlice.reducer;
