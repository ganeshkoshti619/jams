
import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { getCompany } from '../services/companyService'
import { getCurrentUser, logout } from '../services/authService'

function MainLayout() {
    const [company, setCompany] = useState(null)
    const user = getCurrentUser()
    const navigate = useNavigate()

    useEffect(() => {
        getCompany()
            .then(data => setCompany(data))
            .catch(error => console.error(error))
    }, [])

    const handleLogout = () => {
        logout()
        navigate('/login', { replace: true })
    }

    return (
        <div className="app-container">
            <aside className="sidebar">
                <h2 className="logo">JAMS</h2>
                <p className="logo-subtitle">Recruitment Management</p>

                <nav>
                    <NavLink to="/dashboard">Dashboard</NavLink>
                    <NavLink to="/departments">Departments</NavLink>
                    <NavLink to="/employees">Employees</NavLink>
                    <NavLink to="/job-openings">Job Openings</NavLink>
                    <NavLink to="/candidates">Candidates</NavLink>
                    <NavLink to="/applications">Applications</NavLink>
                    <NavLink to="/interviews">Interviews</NavLink>
                    <NavLink to="/company-settings">Company Settings</NavLink>
                </nav>
            </aside>

            <main className="main-content">
                <header className="top-header">
                    <h3>{company?.companyName || 'JAMS'}</h3>

                    <div className="admin-profile">
                        <div>
                            <strong>{user?.username}</strong>
                            <small>{user?.role}</small>
                        </div>

                        <button type="button" onClick={handleLogout}>
                            Logout
                        </button>
                    </div>
                </header>

                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout
