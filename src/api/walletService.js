import { get } from 'react-native/Libraries/NativeComponent/NativeComponentRegistry';
import apiClient from './apiClient';

export const walletService = {
    sendMoney: async (transactionData) => {
        try {
            const response = await apiClient.post('/transactions', transactionData);
            return response.data;
        } catch (error) {
            throw error;
        }
    },

    getTransactions: async (userId) => {
        try {
            const response = await apiClient.get(`/transactions?senderId=${userId}`);
            return response.data;
        } catch (error) {
            throw error;
        }
    }
};