
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Dashboard from './views/Dashboard'
import DepartmentList from './views/departments/DepartmentList'
import DepartmentForm from './views/departments/DepartmentForm'
import Login from './views/auth/Login'
import ProtectedRoute from './components/ProtectedRoute'
import AdminList from './views/admin/AdminList';
import AdminForm from './views/admin/AdminForm';

import './App.css'

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Public route */}
                <Route path="/login" element={<Login />} />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/" element={<MainLayout />}>
                        <Route index element={<Navigate to="/dashboard" replace />} />

                        <Route path="dashboard" element={<Dashboard />} />

                        <Route path="departments" element={<DepartmentList />} />
                        <Route path="departments/new" element={<DepartmentForm />} />
                        <Route path="departments/edit/:encodedId" element={<DepartmentForm />} />
                        <Route path="users" element={<AdminList />} />
                        <Route path="users/new" element={<AdminForm />} />
                        <Route path="users/:encodedId/edit" element={<AdminForm />} />

                    </Route>
                </Route>

                {/* Unknown routes */}
                <Route path="*" element={<Navigate to="/" replace />} />

            </Routes>
        </BrowserRouter>
    )
}

export default App
