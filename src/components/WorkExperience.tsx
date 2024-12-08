import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';

export default function WorkExperience() {
    const {t} = useTranslation();
    const allExperiences = t('workExperience.list', {returnObjects: true}) as Array<{
        id: string;
        title: string;
        company: string;
        location: string;
        duration: string;
    }>;

    return (
        <div id="work-experience" className="p-8">
            <h1 className="text-3xl font-bold mb-6">{t('workExperience.title')}</h1>

            {/* Experience Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {allExperiences.map((experience) => (
                    <article
                        key={experience.id}
                        className="border p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between"
                        aria-labelledby={`experience-title-${experience.id}`}
                    >
                        <div>
                            <h2
                                id={`experience-title-${experience.id}`}
                                className="text-xl font-semibold"
                            >
                                {experience.title}
                            </h2>
                            <p className="text-gray-600">
                                {experience.company} - {experience.location}
                            </p>
                            <p className="text-sm text-gray-500">{experience.duration}</p>
                        </div>
                        <Link
                            to={`/work-experience/${experience.id}`}
                            className="text-blue-500 hover:underline mt-4"
                        >
                            {t('projects.viewDetails', 'View Details')}
                        </Link>
                    </article>
                ))}
            </div>
        </div>
    );
}
