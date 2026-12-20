import { useState, useEffect, useContext } from 'react';
import apiClient from '../api/apiClient';
import { AuthContext } from '../context/authContext';

export default function Dashboard() {
    const { logout } = useContext(AuthContext);

    const [tasks, setTasks] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        dueDate: ''
    });

    const fetchTasks = async () => {
        try {
            setLoading(true);
            const res = await apiClient.get('/tasks');

            const taskList = res.data.tasks || res.data.data || res.data;
            setTasks(Array.isArray(taskList) ? taskList : []);
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to load tasks.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const taskData = {
            ...formData,
            dueDate: formData.dueDate || null
        };

        try {
            if (editingId) {
                await apiClient.put(`/tasks/${editingId}`, taskData);
                setEditingId(null);
            } else {
                await apiClient.post('/tasks', taskData);
            }

            setFormData({ title: '', description: '', dueDate: '' });
            setError('');
            await fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save task.');
        }
    };

    const handleEdit = (task) => {
        setEditingId(task._id);
        setFormData({
            title: task.title,
            description: task.description || '',
            dueDate: task.dueDate ? task.dueDate.substring(0, 10) : ''
        });
    };

    const handleToggle = async (task) => {
        try {
            await apiClient.put(`/tasks/${task._id}`, {
                isCompleted: !task.isCompleted
            });
            await fetchTasks();
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to update task.');
        }
    };

    const handleDelete = async (id) => {
        try {
            await apiClient.delete(`/tasks/${id}`);
            setTasks((prevTasks) =>
                prevTasks.filter((task) => task._id !== id)
            );
            setError('');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to delete task.');
        }
    };

    const cancelEdit = () => {
        setEditingId(null);
        setFormData({ title: '', description: '', dueDate: '' });
    };

    return (
        <div>
            <h1>To-Do Dashboard</h1>
            <button type="button" onClick={logout}>Logout</button>

            <h2>{editingId ? 'Edit Task' : 'Add New Task'}</h2>

            <form onSubmit={handleSubmit}>
                <input
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Task Title"
                    maxLength="100"
                    required
                />

                <br />

                <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Task Description"
                />

                <br />

                <input
                    type="date"
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                />

                <br />

                <button type="submit">
                    {editingId ? 'Update Task' : 'Add Task'}
                </button>

                {editingId && (
                    <button type="button" onClick={cancelEdit}>
                        Cancel
                    </button>
                )}
            </form>

            <h2>My Tasks</h2>

            {error && <p role="alert">{error}</p>}

            {loading ? (
                <p>Loading tasks...</p>
            ) : tasks.length === 0 ? (
                <p>No tasks found. Add your first task!</p>
            ) : (
                tasks.map((task) => (
                    <div key={task._id}>
                        <h3>{task.title}</h3>

                        <p>{task.description}</p>

                        <p>
                            Due Date: {task.dueDate
                                ? new Date(task.dueDate).toLocaleDateString()
                                : 'Not set'}
                        </p>

                        <label>
                            <input
                                type="checkbox"
                                checked={task.isCompleted}
                                onChange={() => handleToggle(task)}
                            />
                            Completed
                        </label>

                        <br />

                        <button
                            type="button"
                            onClick={() => handleEdit(task)}
                        >
                            Edit
                        </button>

                        <button
                            type="button"
                            onClick={() => handleDelete(task._id)}
                        >
                            Delete
                        </button>
                    </div>
                ))
            )}
        </div>
    );
}
