import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentUser: {
    id: 'me',
    username: 'jules_coder',
    fullName: 'Jules Coder',
    avatar: 'https://i.pravatar.cc/150?u=jules',
    posts: 42,
    followers: 1024,
    following: 256,
    bio: 'Software Engineer | React Native enthusiast\nBuilding cool things for the web and mobile.',
  },
  users: [
    {
      id: '1',
      username: 'jules_coder',
      fullName: 'Jules Coder',
      avatar: 'https://i.pravatar.cc/150?u=jules',
      posts: 42,
      followers: 1024,
      following: 256,
      bio: 'Software Engineer | React Native enthusiast',
    },
    {
      id: '2',
      username: 'traveler',
      fullName: 'World Traveler',
      avatar: 'https://i.pravatar.cc/150?u=traveler',
      posts: 128,
      followers: 5400,
      following: 320,
      bio: 'Exploring the world one city at a time. 🌍',
    },
    {
      id: '3',
      username: 'tech_guru',
      fullName: 'Tech Guru',
      avatar: 'https://i.pravatar.cc/150?u=tech',
      posts: 85,
      followers: 12000,
      following: 150,
      bio: 'Latest tech news and reviews. 💻',
    },
    {
      id: '4',
      username: 'foodie',
      fullName: 'Food Lover',
      avatar: 'https://i.pravatar.cc/150?u=food',
      posts: 210,
      followers: 8500,
      following: 400,
      bio: 'Eating my way through life. 🍕',
    },
  ]
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.currentUser = { ...state.currentUser, ...action.payload };
      // Also update in users list if needed
      const userIndex = state.users.findIndex(u => u.id === state.currentUser.id);
      if (userIndex !== -1) {
        state.users[userIndex] = state.currentUser;
      }
    },
  },
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;
