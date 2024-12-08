import {useTranslation} from 'react-i18next';
import {useNavigate, useParams} from 'react-router-dom';

export default function WorkExperienceDetails() {
    const {t} = useTranslation();
    const navigate = useNavigate();
    const {id} = useParams();
    const allExperiences = t('workExperience.list', {returnObjects: true}) as Array<any>;
    const experience = allExperiences.find((exp) => exp.id === id);
    const techStack: string[] = experience.techStack || [];

    if (!experience) {
        return <div>{t('projects.notFound', 'Experience not found!')}</div>;
    }

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold mb-4">{experience.title}</h1>
            <p className="text-lg">{experience.company} - {experience.location}</p>
            <p>{experience.description}</p>
            <div className="p-8">
                <h2 className="text-2xl font-bold">{t('projectDetails.techStack')}</h2>
                <ul className="flex flex-wrap gap-4 mt-4 justify-center">
                    {techStack.map((tech: string, index: number) => (
                        <article key={index} className="px-4 py-2 rounded shadow">
                            {tech}
                        </article>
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
