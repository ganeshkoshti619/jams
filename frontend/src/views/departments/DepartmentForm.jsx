
import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
    createDepartment,
    getDepartmentById,
    updateDepartment
} from '../../services/departmentService'

function DepartmentForm() {
    const navigate = useNavigate()
    const { encodedId } = useParams()

    const isEditMode = Boolean(encodedId)

    const [departmentName, setDepartmentName] = useState('')
    const [description, setDescription] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const loadDepartment = async () => {
        try {
            setLoading(true)

            const department = await getDepartmentById(encodedId)

            setDepartmentName(department.departmentName)
            setDescription(department.description || '')
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        if (isEditMode) {
            loadDepartment()
        }
    }, [encodedId])

    const handleSubmit = async (event) => {
        event.preventDefault()

        try {
            setLoading(true)
            setError('')

            const department = {
                departmentName,
                description
            }

            if (isEditMode) {
                await updateDepartment(encodedId, department)
            } else {
                await createDepartment(department)
            }

            navigate('/departments')
        } catch (error) {
            setError(error.message)
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="dashboard-content">

            <div className="page-header">
                <div>
                    <h1>{isEditMode ? 'Edit Department' : 'Add Department'}</h1>
                    <p>
                        {isEditMode
                            ? 'Update department information.'
                            : 'Create a new department for your company.'}
                    </p>
                </div>
            </div>

            <div className="form-container">
                <form className="department-form" onSubmit={handleSubmit}>

                    <div className="form-group">
                        <label htmlFor="departmentName">
                            Department Name <span className="required">*</span>
                        </label>

                        <input
                            type="text"
                            id="departmentName"
                            placeholder="e.g. Human Resources"
                            value={departmentName}
                            onChange={(event) => setDepartmentName(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="description">
                            Department Description
                        </label>

                        <textarea
                            id="description"
                            placeholder="Enter a brief description of this department..."
                            rows="5"
                            value={description}
                            onChange={(event) => setDescription(event.target.value)}
                        />
                    </div>

                    {error && <p className="form-error">{error}</p>}

                    <div className="form-actions">
                        <button
                            type="button"
                            className="btn-secondary"
                            onClick={() => navigate('/departments')}
                            disabled={loading}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="btn-primary"
                            disabled={loading}
                        >
                            {loading
                                ? 'Processing...'
                                : isEditMode
                                    ? 'Update Department'
                                    : 'Save Department'}
                        </button>
                    </div>

                </form>
            </div>

        </section>
    )
}

export default DepartmentForm
