import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useConsultantStore = create(
  persist(
    (set, get) => ({
      experts: [
        {
          id: 1,
          name: 'Dr. A. Sharma',
          specialty: 'Crop Pathologist',
          experience: '15 Years',
          image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop',
          rating: 4.9,
          location: 'Bhubaneswar',
          status: 'Available',
          consultations: 120,
          description: 'Specialist in diagnosing and treating crop diseases with over a decade of field experience.'
        },
        {
          id: 2,
          name: 'S. Verma',
          specialty: 'Soil Expert',
          experience: '8 Years',
          image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop',
          rating: 4.7,
          location: 'Cuttack',
          status: 'Busy',
          consultations: 85,
          description: 'Expert in soil health management and fertilizer recommendations.'
        },
        {
          id: 3,
          name: 'R. K. Mishra',
          specialty: 'Organic Farming',
          experience: '12 Years',
          image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop',
          rating: 4.8,
          location: 'Puri',
          status: 'Available',
          consultations: 200,
          description: 'Pioneer in organic farming techniques and sustainable agriculture.'
        },
        {
            id: 4,
            name: 'P. Pradhan',
            specialty: 'Horticulture',
            experience: '10 Years',
            image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop',
            rating: 4.6,
            location: 'Sambalpur',
            status: 'Available',
            consultations: 95,
            description: 'Specializes in fruit and vegetable cultivation.'
          },
          {
            id: 5,
            name: 'M. Das',
            specialty: 'Veterinary',
            experience: '6 Years',
            image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop',
            rating: 4.5,
            location: 'Balasore',
            status: 'Offline',
            consultations: 60,
            description: 'Expert in livestock health and management.'
          }
      ],
      filter: 'All',
      searchQuery: '',
      myConsultations: [],

      setFilter: (filter) => set({ filter }),
      setSearchQuery: (query) => set({ searchQuery: query }),
      
      bookConsultation: (expertId) => set((state) => {
        const expert = state.experts.find(e => e.id === expertId);
        if (!expert) return {};
        // Check if already booked to avoid duplicates for this simple implementation
        if (state.myConsultations.some(c => c.expertId === expertId)) return {};
        
        return {
            myConsultations: [...state.myConsultations, { ...expert, expertId: expert.id, bookingDate: new Date().toISOString(), status: 'Pending' }]
        };
      }),

      getFilteredExperts: () => {
        const { experts, filter, searchQuery } = get();
        return experts.filter(expert => {
          const matchesFilter = filter === 'All' || expert.specialty === filter;
          const matchesSearch = expert.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                expert.specialty.toLowerCase().includes(searchQuery.toLowerCase());
          return matchesFilter && matchesSearch;
        });
      }
    }),
    {
      name: 'consultant-storage',
    }
  )
);

export default useConsultantStore;
