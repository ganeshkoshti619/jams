
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { createDepartment } from '../../services/departmentService'

function DepartmentForm() {
    const navigate = useNavigate()

    const [departmentName, setDepartmentName] = useState('')
    const [description, setDescription] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (event) => {
        event.preventDefault()

        try {
            setLoading(true)
            setError('')

            await createDepartment({
                departmentName,
                description
            })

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
                    <h1>Add Department</h1>
                    <p>Create a new department for your company.</p>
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
                            {loading ? 'Saving...' : 'Save Department'}
                        </button>
                    </div>

                </form>
            </div>

        </section>
    )
}

export default DepartmentForm
