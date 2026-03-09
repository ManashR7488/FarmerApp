import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialPosts = [
  {
    id: 1,
    user: 'Ramesh Kumar',
    role: 'Organic Farmer',
    avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?w=100&h=100&fit=crop',
    content: 'Had a great harvest of rice this season using the new organic fertilizer mix! Highly recommended.',
    image: 'https://images.unsplash.com/photo-1536640712-4d4c36ff0e4e?w=600&h=400&fit=crop',
    likes: 245,
    comments: 45,
    time: '2h ago',
    timestamp: Date.now() - 7200000 
  },
  {
    id: 2,
    user: 'Priya Singh',
    role: 'Agronomist',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    content: 'Question for the community: What is the best way to deal with early blight in tomatoes during high humidity?',
    image: null,
    likes: 12,
    comments: 8,
    time: '4h ago',
    timestamp: Date.now() - 14400000
  },
  {
    id: 3,
    user: 'Kiran Patel',
    role: 'Farmer',
    avatar: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=100&h=100&fit=crop',
    content: 'Just installed a new drip irrigation system. Hoping to save 40% water this summer.',
    image: 'https://images.unsplash.com/photo-1563514227147-6d2ff63448ee?w=600&h=400&fit=crop',
    likes: 89,
    comments: 12,
    time: '1d ago',
    timestamp: Date.now() - 86400000
  }
];

export const useCommunityStore = create(
  persist(
    (set) => ({
      posts: initialPosts,
      
      addPost: (post) => set((state) => ({
        posts: [
          {
            ...post,
            id: Date.now(),
            likes: 0,
            comments: 0,
            time: 'Just now',
            timestamp: Date.now()
          },
          ...state.posts
        ]
      })),

      toggleLike: (postId) => set((state) => ({
        posts: state.posts.map((post) => {
          if (post.id === postId) {
            // Simplified toggle simulation: +1 or -1 based on assumption
            // ideally we track if current user liked it, but for simple store we just increment
            return { ...post, likes: post.likes + 1 };
          }
          return post;
        })
      })),
      
      resetStore: () => set({ posts: initialPosts })
    }),
    {
      name: 'community-storage',
    }
  )
);
