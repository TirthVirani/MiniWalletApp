import { create } from 'zustand';

const useUserStore = create((set) => ({
    userData: null,
    transactions: [],

    setUserData: (data) => set({ userData: data }),
    setTransactions: (list) => set({ transactions: list }),
    clearUser: () => set({ userData: null, transactions: [] }),
}));

export default useUserStore;