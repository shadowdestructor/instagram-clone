import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  posts: [
    {
      id: '1',
      username: 'jules_coder',
      avatar: 'https://i.pravatar.cc/150?u=jules',
      image: 'https://picsum.photos/id/10/800/800',
      likes: 1234,
      isLiked: false,
      caption: 'Building an Instagram clone with React Native! 🚀 #coding #reactnative',
      comments: [
        { id: 'c1', username: 'traveler', text: 'Looks amazing!' },
        { id: 'c2', username: 'tech_guru', text: 'Great work! 🔥' },
      ],
    },
    {
      id: '2',
      username: 'traveler_globetrotter',
      avatar: 'https://i.pravatar.cc/150?u=traveler',
      image: 'https://picsum.photos/id/20/800/800',
      likes: 567,
      isLiked: true,
      caption: 'Beautiful sunset at the beach. 🌅 #nature #travel',
      comments: [
        { id: 'c3', username: 'foodie', text: 'I wish I was there!' },
      ],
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
    toggleLike: (state, action) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        if (post.isLiked) {
          post.likes -= 1;
          post.isLiked = false;
        } else {
          post.likes += 1;
          post.isLiked = true;
        }
      }
    },
    addComment: (state, action) => {
      const { postId, comment } = action.payload;
      const post = state.posts.find(p => p.id === postId);
      if (post) {
        post.comments.push({
          id: Date.now().toString(),
          ...comment
        });
      }
    },
    addStory: (state, action) => {
      state.stories.push(action.payload);
    }
  },
});

export const { toggleLike, addComment, addStory } = feedSlice.actions;
export default feedSlice.reducer;
