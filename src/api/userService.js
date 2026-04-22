import apiClient from './apiClient';

export const userService = {

    getUserProfile: async (uid) => {
        try {
            const response = await apiClient.get(`/users?uid=${uid}`);
            return response.data;
        } catch (error) {
            console.error("Error fetching user profile:", error);
            throw error;
        }
    },

    addUserProfile: async (userData) => {
        try {
            const response = await apiClient.post('/users', userData);
            return response.data;
        } catch (error) {
            console.error("Error adding user profile:", error);
            throw error;
        }
    },

    updateProfile: async (uid, updateData) => {
        try {
            const user = await userService.getUserProfile(uid);

            if (user && user[0].id) {
                const response = await apiClient.patch(`/users/${user[0].id}`, updateData);
                return response.data;
            } else {
                throw new Error("User not found on server");
            }
        } catch (error) {
            console.error("Error in updateProfileByUid:", error);
            throw error;
        }
    },
};