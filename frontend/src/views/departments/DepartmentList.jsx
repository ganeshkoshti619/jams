import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getAllDepartments } from '../../services/departmentService'
function DepartmentList() {
    const navigate = useNavigate()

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