import {useTranslation} from 'react-i18next';

const Description = () => {
    const {t} = useTranslation();
    const descriptionParts = t('aboutMe.description', {returnObjects: true});

    return (
        <section id="about" className="flex flex-col p-6 rounded-lg w-full mx-auto">
            <h1 className="text-2xl font-bold mb-4">{t('aboutMe.title')}</h1>
            {Array.isArray(descriptionParts) &&
                descriptionParts.map((part, index) => (
                    <p key={index}>
                        {part}
                    </p>
                ))}
        </section>
    );
};

export default Description;
