import React, { useState } from 'react';
import { useProjects } from '../context/ProjectContext';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import { Trash2, Plus, Image as ImageIcon, Lock } from 'lucide-react';

const Admin = () => {
    const { projects, addProject, deleteProject } = useProjects();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');

    const [newProject, setNewProject] = useState({
        title: '',
        category: 'Web',
        image: '',
        description: ''
    });

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === 'admin123') {
            setIsAuthenticated(true);
            setError('');
        } else {
            setError('Invalid password');
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!newProject.title || !newProject.description) return;

        // Use a default image if none provided
        const projectToAdd = {
            ...newProject,
            image: newProject.image || 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'
        };

        addProject(projectToAdd);
        setNewProject({ title: '', category: 'Web', image: '', description: '' });
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 sm:px-6">
                <Card className="w-full max-w-md p-6 sm:p-8">
                    <div className="flex flex-col items-center mb-6">
                        <div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center mb-4">
                            <Lock className="w-6 h-6 text-accent" />
                        </div>
                        <h1 className="text-2xl font-bold text-center">Admin Login</h1>
                    </div>
                    <form onSubmit={handleLogin} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-secondary border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent"
                                placeholder="Enter admin password"
                            />
                        </div>
                        {error && <p className="text-red-500 text-sm">{error}</p>}
                        <Button type="submit" className="w-full">Login</Button>
                    </form>
                </Card>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-20 px-4 sm:px-6 container mx-auto">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 sm:mb-10">
                <h1 className="text-2xl sm:text-3xl font-bold">Project Management</h1>
                <Button variant="secondary" onClick={() => setIsAuthenticated(false)} size="sm">Logout</Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Add New Project Form */}
                <div className="lg:col-span-1 order-2 lg:order-1">
                    <Card className="sticky top-24">
                        <h2 className="text-xl font-bold mb-6 flex items-center">
                            <Plus className="w-5 h-5 mr-2 text-accent" />
                            Add New Project
                        </h2>
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Title</label>
                                <input
                                    type="text"
                                    value={newProject.title}
                                    onChange={(e) => setNewProject({ ...newProject, title: e.target.value })}
                                    className="w-full bg-secondary border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent"
                                    placeholder="Project Name"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Category</label>
                                <select
                                    value={newProject.category}
                                    onChange={(e) => setNewProject({ ...newProject, category: e.target.value })}
                                    className="w-full bg-secondary border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent"
                                >
                                    <option value="Web">Web Development</option>
                                    <option value="Mobile">Mobile App</option>
                                    <option value="Design">UI/UX Design</option>
                                    <option value="Cloud">Cloud Services</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Image URL</label>
                                <div className="relative">
                                    <ImageIcon className="absolute left-3 top-3 w-4 h-4 text-gray-500" />
                                    <input
                                        type="url"
                                        value={newProject.image}
                                        onChange={(e) => setNewProject({ ...newProject, image: e.target.value })}
                                        className="w-full bg-secondary border border-gray-700 rounded-lg pl-10 pr-4 py-2 text-white focus:outline-none focus:border-accent"
                                        placeholder="https://example.com/image.jpg"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Description</label>
                                <textarea
                                    value={newProject.description}
                                    onChange={(e) => setNewProject({ ...newProject, description: e.target.value })}
                                    className="w-full bg-secondary border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-accent h-32 resize-none"
                                    placeholder="Project details..."
                                    required
                                />
                            </div>

                            <Button type="submit" className="w-full">Create Project</Button>
                        </form>
                    </Card>
                </div>

                {/* Project List */}
                <div className="lg:col-span-2 space-y-4 order-1 lg:order-2">
                    <h2 className="text-xl font-bold mb-4">Existing Projects ({projects.length})</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {projects.map((project) => (
                            <Card key={project.id} className="group relative overflow-hidden flex flex-col h-full">
                                <div className="aspect-video w-full overflow-hidden rounded-lg mb-4 bg-gray-800">
                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        className="w-full h-full object-cover transition-transform group-hover:scale-105"
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80'; }}
                                    />
                                </div>
                                <div className="flex-grow">
                                    <div className="flex justify-between items-start mb-2">
                                        <div>
                                            <span className="text-accent text-xs font-medium uppercase tracking-wider block mb-1">{project.category}</span>
                                            <h3 className="text-lg font-bold leading-tight">{project.title}</h3>
                                        </div>
                                        <button
                                            onClick={() => deleteProject(project.id)}
                                            className="text-gray-400 hover:text-red-500 transition-colors p-2 -mr-2"
                                            title="Delete Project"
                                        >
                                            <Trash2 className="w-5 h-5" />
                                        </button>
                                    </div>
                                    <p className="text-sm text-gray-400 line-clamp-2">{project.description}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
