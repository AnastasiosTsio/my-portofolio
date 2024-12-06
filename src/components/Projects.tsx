import {Link} from 'react-router-dom';
import {useTranslation} from 'react-i18next';

export default function Projects() {
    const {t} = useTranslation();
    const projects = t('projects.list', {returnObjects: true}) as Array<{
        id: string;
        title: string;
        description: string;
    }>;

    return (
        <div id="projects" className="p-8">
            <h1 className="text-3xl font-bold mb-6">{t('projects.title')}</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div
                        key={project.id}
                        className="border p-4 rounded-lg shadow hover:shadow-lg transition"
                    >
                        <h2 className="text-xl font-semibold">{project.title}</h2>
                        <p className="text-gray-600">{project.description}</p>
                        <Link
                            to={`/projects/${project.id}`} // Dynamic link to the detailed page
                            className="text-blue-500 hover:underline mt-4 block"
                        >
                            {t('projects.viewDetails', 'View Details')}
                        </Link>
                    </div>
                ))}
            </div>
        </div>
    );
}
