import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const initialProducts = [
    {
        id: 1,
        name: 'Organic Wheat Seeds',
        price: 1200,
        currency: '₹',
        displayPrice: '₹1,200',
        unit: 'per 10kg',
        category: 'Seeds',
        image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=300&h=300&fit=crop',
        rating: 4.8,
        seller: 'Green Earth Seeds'
    },
    {
        id: 2,
        name: 'Neem Fertilizer',
        price: 450,
        currency: '₹',
        displayPrice: '₹450',
        unit: 'per bag',
        category: 'Fertilizer',
        image: 'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=300&h=300&fit=crop',
        rating: 4.5,
        seller: 'Natural Grow'
    },
    {
        id: 3,
        name: 'Garden Tools Set',
        price: 899,
        currency: '₹',
        displayPrice: '₹899',
        unit: 'set',
        category: 'Tools',
        image: 'https://images.unsplash.com/photo-1416879895669-b9d0972cb594?w=300&h=300&fit=crop',
        rating: 4.9,
        seller: 'Agro Tools'
    },
    {
        id: 4,
        name: 'Solar Insect Trap',
        price: 1500,
        currency: '₹',
        displayPrice: '₹1,500',
        unit: 'piece',
        category: 'Machinery',
        image: 'https://images.unsplash.com/photo-1592878904946-b3cd8ae46305?w=300&h=300&fit=crop',
        rating: 4.2,
        seller: 'Solar Tech'
    }
];

const useMarketplaceStore = create(
    persist(
        (set, get) => ({
            products: initialProducts,
            cart: [],
            searchQuery: '',
            selectedCategory: 'All',

            setSearchQuery: (query) => set({ searchQuery: query }),
            setSelectedCategory: (category) => set({ selectedCategory: category }),
            
            addToCart: (product) => {
                const { cart } = get();
                const existingItem = cart.find(item => item.id === product.id);
                
                if (existingItem) {
                    set({
                        cart: cart.map(item => 
                            item.id === product.id 
                                ? { ...item, quantity: item.quantity + 1 }
                                : item
                        )
                    });
                } else {
                    set({ cart: [...cart, { ...product, quantity: 1 }] });
                }
            },

            removeFromCart: (productId) => {
                set({ cart: get().cart.filter(item => item.id !== productId) });
            },

            updateQuantity: (productId, quantity) => {
                if (quantity <= 0) {
                    get().removeFromCart(productId);
                    return;
                }
                set({
                    cart: get().cart.map(item =>
                        item.id === productId ? { ...item, quantity } : item
                    )
                });
            },

            clearCart: () => set({ cart: [] }),
            
            // Helpful selector-like functions (computed derived state isn't direct in basic zustand, 
            // but we can expose getters or filter in component)
            getFilteredProducts: () => {
                const { products, searchQuery, selectedCategory } = get();
                return products.filter(product => {
                    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                                          product.category.toLowerCase().includes(searchQuery.toLowerCase());
                    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
                    return matchesSearch && matchesCategory;
                });
            }
        }),
        {
            name: 'marketplace-storage', // name of the item in the storage (must be unique)
            getStorage: () => localStorage, // (optional) by default, 'localStorage' is used
        }
    )
);

export default useMarketplaceStore;
