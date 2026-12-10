
import BASE_API_URL from './api';

export const login = async (username, password) => {

    const response = await fetch(`${BASE_API_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            username,
            password
        })
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || 'Invalid username or password');
    }

    // Store authentication details
    localStorage.setItem('token', data.token);
    localStorage.setItem('username', data.username);
    localStorage.setItem('role', data.role);

    return data;
};

export const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    localStorage.removeItem('role');
};

export const getCurrentUser = () => {

    const token = localStorage.getItem('token');

    if (!token) {
        return null;
    }

    return {
        token,
        username: localStorage.getItem('username'),
        role: localStorage.getItem('role')
    };
};
