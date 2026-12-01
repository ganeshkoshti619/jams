
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import Dashboard from './views/Dashboard'
import DepartmentList from './views/departments/DepartmentList'
import DepartmentForm from './views/departments/DepartmentForm'
import './App.css'


function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="departments" element={<DepartmentList />} />
                    <Route path="departments/new" element={<DepartmentForm />} />
                    <Route path="/departments/edit/:encodedId" element={<DepartmentForm />} />
                </Route>

            </Routes>
        </BrowserRouter>
    )
}

export default App
