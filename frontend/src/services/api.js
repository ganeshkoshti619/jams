
const BASE_API_URL = 'http://localhost:8080';

export const apiFetch = async (url, options = {}) => {

    const token = localStorage.getItem('token');

    const headers = {
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    return fetch(url, {
        ...options,
        headers
    });
};

export default BASE_API_URL;
