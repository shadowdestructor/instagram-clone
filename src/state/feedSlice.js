import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  posts: [
    {
      id: '1',
      username: 'jules_coder',
      avatar: 'https://i.pravatar.cc/150?u=jules',
      image: 'https://picsum.photos/id/10/800/800',
      likes: 1234,
      caption: 'Building an Instagram clone with React Native! 🚀 #coding #reactnative',
      comments: 42,
    },
    {
      id: '2',
      username: 'traveler_globetrotter',
      avatar: 'https://i.pravatar.cc/150?u=traveler',
      image: 'https://picsum.photos/id/20/800/800',
      likes: 567,
      caption: 'Beautiful sunset at the beach. 🌅 #nature #travel',
      comments: 12,
    },
  ],
  stories: [
    { id: '1', username: 'me', avatar: 'https://i.pravatar.cc/150?u=me', isUser: true },
    { id: '2', username: 'jules_coder', avatar: 'https://i.pravatar.cc/150?u=jules' },
    { id: '3', username: 'traveler', avatar: 'https://i.pravatar.cc/150?u=traveler' },
    { id: '4', username: 'tech_guru', avatar: 'https://i.pravatar.cc/150?u=tech' },
    { id: '5', username: 'foodie', avatar: 'https://i.pravatar.cc/150?u=food' },
  ],
};

const feedSlice = createSlice({
  name: 'feed',
  initialState,
  reducers: {
    likePost: (state, action) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) post.likes += 1;
    },
  },
});

export const { likePost } = feedSlice.actions;
export default feedSlice.reducer;
