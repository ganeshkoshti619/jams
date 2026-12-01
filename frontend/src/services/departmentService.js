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

// Get department by encoded ID
export const getDepartmentById = async (encodedId) => {
    const response = await fetch(
        `${BASE_API_URL}/api/departments/${encodedId}`
    )

    if (!response.ok) {
        throw new Error('Failed to fetch department')
    }

    return await response.json()
}


// Update department
export const updateDepartment = async (encodedId, department) => {
    const response = await fetch(
        `${BASE_API_URL}/api/departments/${encodedId}`,
        {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(department)
        }
    )

    if (!response.ok) {
        throw new Error('Failed to update department')
    }

    return await response.json()
}

// Delete department
export const deleteDepartment = async (encodedId) => {
    const response = await fetch(
        `${BASE_API_URL}/api/departments/${encodedId}`,
        {
            method: 'DELETE'
        }
    )

    if (!response.ok) {
        throw new Error('Failed to delete department')
    }
}