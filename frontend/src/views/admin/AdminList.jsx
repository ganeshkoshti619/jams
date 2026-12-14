
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, Trash2 } from 'lucide-react';
import adminService from '../../services/adminService';

function AdminList() {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const navigate = useNavigate();

    const loadUsers = async () => {
        try {
            const data = await adminService.getAllUsers();
            setUsers(data);
        } catch (error) {
            console.error('Error loading users:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
    }, []);

    const handleDelete = async (encodedId) => {
        if (!window.confirm('Are you sure you want to delete this user?')) {
            return;
        }

        try {
            await adminService.deleteUser(encodedId);
            loadUsers();
        } catch (error) {
            console.error('Error deleting user:', error);
        }
    };

    if (loading) {
        return <p>Loading users...</p>;
    }

    return (
        <section className="dashboard-content">

            <div className="page-header">
                <div>
                    <h1>User Management</h1>
                    <p>Manage your company's users and their roles.</p>
                </div>

                <button
                    type="button"
                    className="btn-primary"
                    onClick={() => navigate('/users/new')}
                >
                    + Add User
                </button>
            </div>

            <div className="table-container">
                <table>
                    <thead>
                        <tr>
                            <th>#</th>
                            <th>Username</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Created Date</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.length > 0 ? (
                            users.map((user, index) => (
                                <tr key={user.encodedId}>
                                    <td>{index + 1}</td>
                                    <td>{user.username}</td>
                                    <td>{user.role}</td>
                                    <td>
                                        {user.isActive ? 'Active' : 'Inactive'}
                                    </td>
                                    <td>{user.createdAt}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button
                                                type="button"
                                                className="btn-action btn-edit"
                                                title="Edit User"
                                                onClick={() =>
                                                    navigate(`/users/${user.encodedId}/edit`)
                                                }
                                            >
                                                <Pencil size={16} />
                                            </button>

                                            <button
                                                type="button"
                                                className="btn-action btn-delete"
                                                title="Delete User"
                                                onClick={() =>
                                                    handleDelete(user.encodedId)
                                                }
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6">No users found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

        </section>
    );
}

export default AdminList;
