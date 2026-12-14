import BASE_API_URL, { apiFetch } from './api';

const getAllUsers = async () => {
    const response = await apiFetch(`${BASE_API_URL}/api/admin`);

    if (!response.ok) {
        throw new Error('Failed to fetch users');
    }

    return response.json();
};

const createUser = async (userData) => {
    const response = await apiFetch(`${BASE_API_URL}/api/admin`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });

    if (!response.ok) {
        throw new Error('Failed to create user');
    }

    return response.json();
};

const updateUser = async (encodedId, userData) => {
    const response = await apiFetch(
        `${BASE_API_URL}/api/admin/${encodedId}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        }
    );

    if (!response.ok) {
        throw new Error('Failed to update user');
    }

    return response.json();
};

const deleteUser = async (encodedId) => {
    const response = await apiFetch(
        `${BASE_API_URL}/api/admin/${encodedId}`,
        { method: 'DELETE' }
    );

    if (!response.ok) {
        throw new Error('Failed to delete user');
    }
};

export default {
    getAllUsers,
    createUser,
    updateUser,
    deleteUser
};