import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  currentUser: {
    username: 'jules_coder',
    fullName: 'Jules Coder',
    avatar: 'https://i.pravatar.cc/150?u=jules',
    posts: 42,
    followers: 1024,
    following: 256,
    bio: 'Software Engineer | React Native enthusiast\nBuilding cool things for the web and mobile.',
  },
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    updateProfile: (state, action) => {
      state.currentUser = { ...state.currentUser, ...action.payload };
    },
  },
});

export const { updateProfile } = userSlice.actions;
export default userSlice.reducer;
