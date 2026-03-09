import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useUserStore = create(
  persist(
    (set) => ({
      profile: null,
      stats: {
        orders: 0,
        consults: 0,
        posts: 0,
      },
      isAuthenticated: false,

      login: (email, password) => {
        // Mock login logic
        // In a real app, this would be an API call
        if (email && password) {
          set({
            isAuthenticated: true,
            profile: {
                name: 'Manash Ranjan',
                role: 'Premium Member',
                email: email,
                phone: '+91 98765 43210',
                avatar: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef',
            },
           stats: {
            orders: 12,
            consults: 5,
            posts: 28,
           }
          });
          return true;
        }
        return false;
      },

      signup: (profileData) => {
        // Mock signup logic
        set({
          isAuthenticated: true,
          profile: {
            ...profileData,
            role: 'Member', // Default role
            avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=880&q=80', // Default avatar
          },
          stats: {
            orders: 0,
            consults: 0,
            posts: 0,
          }
        });
        return true;
      },

      logout: () => {
        set({
          isAuthenticated: false,
          profile: null,
           stats: {
            orders: 0,
            consults: 0,
            posts: 0,
          }
        });
      },

      updateProfile: (newProfile) =>
        set((state) => ({
          profile: { ...state.profile, ...newProfile },
        })),
      updateStats: (newStats) =>
        set((state) => ({
          stats: { ...state.stats, ...newStats },
        })),
    }),
    {
      name: 'user-storage', // name of the item in the storage (must be unique)
    }
  )
);
