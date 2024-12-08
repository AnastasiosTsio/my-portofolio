import {useNavigate, useParams} from 'react-router-dom';
import {useTranslation} from 'react-i18next';

interface Project {
    id: string;
    title: string;
    description: string;
}

export default function ProjectDetail() {
    const {id} = useParams<{ id: string }>();
    const {t} = useTranslation();
    const navigate = useNavigate();

    // Explicitly cast the return type of t to Project[]
    const projects = t('projects.list', {returnObjects: true}) as Project[];
    const project = projects.find((p) => p.id === id);

    if (!project) {
        return <p className="p-8 text-red-500">{t('projects.notFound')}</p>;
    }

    const details = t(`projectDetails.${id}.details`);
    const techStack: string[] = t(`projectDetails.${id}.tech-stack`, {returnObjects: true}) as string[];

    return (
        <div>
            <div className="p-8">
                <h1 className="text-3xl font-bold">{project.title}</h1>
                <p className="mt-4 text-gray-700">{project.description}</p>
                <p className="mt-4 text-gray-500">{details}</p>
            </div>
            <div className="p-8">
                <h2 className="text-2xl font-bold">{t('projectDetails.techStack')}</h2>
                <ul className="flex flex-row gap-4 mt-4 justify-center">
                    {techStack.map((tech: string, index: number) => (
                        <li key={index} className="bg-gray-100 px-4 py-2 rounded shadow">
                            {tech}
                        </li>
                    ))}
                </ul>
            </div>
            <button
                onClick={() => navigate("/")}
                className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
            >
                {t('projects.goBack')}
            </button>
        </div>
    );
}
