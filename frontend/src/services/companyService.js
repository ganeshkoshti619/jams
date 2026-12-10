
import BASE_API_URL, { apiFetch } from './api'

export const getCompany = async () => {
    const response = await apiFetch(`${BASE_API_URL}/api/company`)

    if (!response.ok) {
        throw new Error('Failed to fetch company details')
    }

    return response.json()
}
