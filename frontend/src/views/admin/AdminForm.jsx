import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import adminService from '../../services/adminService';
import './AdminList.css';

function AdminForm() {

    const navigate = useNavigate();
    const { encodedId } = useParams();
    const isEditMode = Boolean(encodedId);

    const [formData, setFormData] = useState({
        username: '',
        password: '',
        role: 'RECRUITER',
        isActive: true
    });

    const [loading, setLoading] = useState(isEditMode);

    useEffect(() => {
        if (isEditMode) {
            loadUser();
        }
    }, [encodedId]);

    const loadUser = async () => {
        try {
            const users = await adminService.getAllUsers();
            const user = users.find(u => u.encodedId === encodedId);

            if (!user) {
                alert('User not found');
                navigate('/users');
                return;
            }

            setFormData({
                username: user.username,
                password: '',
                role: user.role,
                isActive: user.isActive
            });
        } catch (error) {
            console.error('Error loading user:', error);
            alert('Failed to load user');
            navigate('/users');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isEditMode) {
                await adminService.updateUser(encodedId, {
                    username: formData.username,
                    role: formData.role,
                    isActive: formData.isActive
                });
            } else {
                await adminService.createUser({
                    username: formData.username,
                    password: formData.password,
                    role: formData.role
                });
            }

            navigate('/users');
        } catch (error) {
            console.error('Error saving user:', error);
            alert(error.response?.data?.message || 'Failed to save user');
        }
    };

    if (loading) {
        return <p>Loading user...</p>;
    }

    
return (
    <section className="dashboard-content">

        <div className="page-header">
            <div>
                <h1>{isEditMode ? 'Edit User' : 'Add User'}</h1>
                <p>
                    {isEditMode
                        ? 'Update user details and account status.'
                        : 'Create a new user account for your company.'}
                </p>
            </div>
        </div>

        <div className="form-container">
            <form onSubmit={handleSubmit}>

                <div className="form-group">
                    <label>Username</label>
                    <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleChange}
                        required
                        minLength="3"
                        maxLength="100"
                    />
                </div>

                {!isEditMode && (
                    <div className="form-group">
                        <label>Password</label>
                        <input
                            type="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            required
                            minLength="8"
                            maxLength="100"
                        />
                    </div>
                )}

                <div className="form-group">
                    <label>Role</label>
                    <select
                        name="role"
                        value={formData.role}
                        onChange={handleChange}
                    >
                        <option value="ADMIN">Admin</option>
                        <option value="RECRUITER">Recruiter</option>
                        <option value="HR_MANAGER">HR Manager</option>
                    </select>
                </div>

                {isEditMode && (
                    <div className="form-group">
                        <label>
                            
                            Active
                        </label>
                        <input
                                type="checkbox"
                                name="isActive"
                                checked={formData.isActive}
                                onChange={handleChange}
                            />
                    </div>
                )}

                <div className="form-actions">
                    <button type="submit" className="btn-primary">
                        {isEditMode ? 'Update User' : 'Save User'}
                    </button>

                    <button
                        type="button"
                        className="btn-secondary"
                        onClick={() => navigate('/users')}
                    >
                        Cancel
                    </button>
                </div>

            </form>
        </div>

    </section>
);

}

export default AdminForm;