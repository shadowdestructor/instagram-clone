import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reels: [
    {
      id: '1',
      username: 'jules_coder',
      avatar: 'https://i.pravatar.cc/150?u=jules',
      videoUrl: 'https://d23dyxeqlo5psv.cloudfront.net/big_buck_bunny.mp4',
      likes: '12.5k',
      caption: 'Nature is beautiful 🐰 #nature #bunny',
      comments: '456',
    },
    {
      id: '2',
      username: 'traveler',
      avatar: 'https://i.pravatar.cc/150?u=traveler',
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
      likes: '8.2k',
      caption: 'Check out this animation! 🐘 #animation #art',
      comments: '123',
    },
    {
      id: '3',
      username: 'tech_guru',
      avatar: 'https://i.pravatar.cc/150?u=tech',
      videoUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
      likes: '45.1k',
      caption: 'Fire! 🔥 #tech #blaze',
      comments: '890',
    },
  ],
};

const reelsSlice = createSlice({
  name: 'reels',
  initialState,
  reducers: {
    likeReel: (state, action) => {
      // Logic for liking a reel
    },
  },
});

export const { likeReel } = reelsSlice.actions;
export default reelsSlice.reducer;
