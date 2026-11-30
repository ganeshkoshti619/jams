import BASE_API_URL from './api'

export const getAllDepartments = async () => {
    const response = await fetch(`${BASE_API_URL}/api/departments`)

    if (!response.ok) {
        throw new Error('Failed to fetch departments')
    }

    return await response.json()
}

export const createDepartment = async (departmentData) => {
    const response = await fetch(`${BASE_API_URL}/api/departments`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(departmentData),
    })

    if (!response.ok) {
        throw new Error('Failed to create department')
    }

    return await response.json()
}