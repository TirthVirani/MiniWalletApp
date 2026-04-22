import axios from 'axios';

const apiClient = axios.create({
    baseURL: 'https://69e20115b1cb62b9f317a387.mockapi.io/api/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
});

export default apiClient;