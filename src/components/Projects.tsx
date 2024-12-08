import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';
import {useMemo, useState} from 'react';

export default function Projects() {
    const {t} = useTranslation();
    const allProjects = t('projects.list', {returnObjects: true}) as Array<{
        id: string;
        title: string;
        description: string;
        category: string;
    }>;

    // Extract categories dynamically
    const categories = useMemo(() => {
        const uniqueCategories = Array.from(new Set(allProjects.map((project) => project.category)));
        return ['All', ...uniqueCategories]; // Add "All" option
    }, [allProjects]);

    const [filter, setFilter] = useState<string>('All');

    const filteredProjects = filter === 'All'
        ? allProjects
        : allProjects.filter((project) => project.category === filter);

    return (
        <div id="projects" className="p-8">
            <h1 className="text-3xl font-bold mb-6">{t('projects.title')}</h1>
            <div className="mb-4">
                <label htmlFor="categoryFilter" className="mr-2">Filter by Category:</label>
                <select
                    id="categoryFilter"
                    value={filter}
                    onChange={(e) => setFilter(e.target.value)}
                    className="border p-2 rounded"
                >
                    {categories.map((category) => (
                        <option key={category} value={category}>
                            {category}
                        </option>
                    ))}
                </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                    <article
                        key={project.id}
                        className="border p-4 rounded-lg shadow hover:shadow-lg transition"
                        aria-labelledby={`project-title-${project.id}`}
                    >
                        <h2 id={`project-title-${project.id}`} className="text-xl font-semibold">
                            {project.title}
                        </h2>
                        <p className="text-gray-600">{project.description}</p>
                        <Link
                            to={`/projects/${project.id}`} // Dynamic link to the detailed page
                            className="text-blue-500 hover:underline mt-4 block"
                        >
                            {t('projects.viewDetails', 'View Details')}
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}
