import React, { createContext, useContext, useState, useEffect } from 'react';

const ProjectContext = createContext();

const defaultProjects = [
    {
        id: 1,
        title: 'E-Commerce Platform',
        category: 'Web',
        image: 'https://images.unsplash.com/photo-1557821552-17105176677c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'A full-stack e-commerce solution with payment gateway integration and admin dashboard.'
    },
    {
        id: 2,
        title: 'Finance Tracker App',
        category: 'Mobile',
        image: 'https://images.unsplash.com/photo-1554224155-984bb179d8df?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Cross-platform mobile application for personal finance management and budgeting.'
    },
    {
        id: 3,
        title: 'Corporate Branding',
        category: 'Design',
        image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Complete brand identity design including logo, stationery, and brand guidelines.'
    },
    {
        id: 4,
        title: 'SaaS Dashboard',
        category: 'Web',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        description: 'Responsive analytics dashboard for a SaaS platform with real-time data visualization.'
    },
];

export const ProjectProvider = ({ children }) => {
    const [projects, setProjects] = useState(() => {
        const savedProjects = localStorage.getItem('projects');
        return savedProjects ? JSON.parse(savedProjects) : defaultProjects;
    });

    useEffect(() => {
        localStorage.setItem('projects', JSON.stringify(projects));
    }, [projects]);

    const addProject = (project) => {
        setProjects((prev) => [...prev, { ...project, id: Date.now() }]);
    };

    const deleteProject = (id) => {
        setProjects((prev) => prev.filter((project) => project.id !== id));
    };

    return (
        <ProjectContext.Provider value={{ projects, addProject, deleteProject }}>
            {children}
        </ProjectContext.Provider>
    );
};

export const useProjects = () => {
    const context = useContext(ProjectContext);
    if (!context) {
        throw new Error('useProjects must be used within a ProjectProvider');
    }
    return context;
};
