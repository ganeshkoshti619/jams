import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { Pencil, Trash2 } from 'lucide-react'
import { getAllDepartments, deleteDepartment } from '../../services/departmentService'
function DepartmentList() {
    const navigate = useNavigate()

    const handleDelete = async (encodedId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this department?'
        )

        if (!confirmed) return

        try {
            await deleteDepartment(encodedId)

            setDepartments((previousDepartments) =>
                previousDepartments.filter(
                    (department) => department.encodedId !== encodedId
                )
            )
        } catch (error) {
            console.error(error)
            alert('Failed to delete department.')
        }
    }

    const handleEdit = (encodedId) => {
        navigate(`/departments/edit/${encodedId}`)
    }

    const [departments, setDepartments] = useState([])

    useEffect(() =>{
        getAllDepartments()
        .then(data => setDepartments(data))
        .catch(error => console.error(error))
    }, [])
    return (
        <section className="dashboard-content">
            <div className="page-header">
                <div>
                    <h1>Departments</h1>
                    <p>Manage your company's departments.</p>
                </div>

                <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate('/departments/new')}
                >
                    + Add Department
                </button>
            </div>
            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Department Name</th>
                            <th>Description</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {departments.length > 0 ? (
                            departments.map((department, index) => (
                                <tr key={department.departmentId}>
                                    <td>{index + 1}</td>
                                    <td>{department.departmentName}</td>
                                    <td>{department.description || ''}</td>
                                    <td>{department.isActive ? 'Active' : 'Inactive'}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                type="button"
                                                className="btn-action btn-edit"
                                                title="Edit Department"
                                                onClick={() => handleEdit(department.encodedId)}
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                type="button"
                                                className="btn-action btn-delete"
                                                title="Delete Department"
                                                onClick={() => handleDelete(department.encodedId)}
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="4">No departments found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    )
}

export default DepartmentList