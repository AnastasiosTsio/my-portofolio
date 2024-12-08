import {useMemo, useState} from 'react';
import Select, {MultiValue, StylesConfig} from 'react-select';
import {useTranslation} from 'react-i18next';
import {Link} from 'react-router-dom';

export default function Projects() {
    const {t} = useTranslation();
    const allProjects = t('projects.list', {returnObjects: true}) as Array<{
        id: string;
        title: string;
        description: string;
        category: string;
    }>;

    const projectDetails = t('projectDetails', {returnObjects: true}) as Record<
        string,
        { 'tech-stack'?: string[] }
    >;

    // Map `tech-stack` from `projectDetails` to `allProjects`
    const allProjectsWithTechStack = useMemo(() => {
        return allProjects.map((project) => ({
            ...project,
            techStack: projectDetails[project.id]?.['tech-stack'] || [],
        }));
    }, []);

    // Extract categories and skills dynamically
    const categoryOptions = useMemo(() => {
        return Array.from(
            new Set(allProjectsWithTechStack.map((project) => project.category))
        ).map((category) => ({value: category, label: category}));
    }, [allProjectsWithTechStack]);

    const skillOptions = useMemo(() => {
        return Array.from(
            new Set(allProjectsWithTechStack.flatMap((project) => project.techStack))
        ).map((skill) => ({value: skill, label: skill}));
    }, [allProjectsWithTechStack]);

    // Define the correct types for options
    type Option = { value: string; label: string };

    // Ensure the state is typed properly
    const [selectedCategories, setSelectedCategories] = useState<MultiValue<Option>>([]);
    const [selectedSkills, setSelectedSkills] = useState<MultiValue<Option>>([]);

    // Filtering logic with explicit types
    const filteredProjects = allProjectsWithTechStack.filter((project) => {
        const categoryMatches: boolean =
            selectedCategories.length === 0 ||
            selectedCategories.some((option) => option.value === project.category);

        const skillMatches: boolean =
            selectedSkills.length === 0 ||
            selectedSkills.some((option) => project.techStack.includes(option.value));

        return categoryMatches && skillMatches;
    });

    const customStyles: StylesConfig<Option, true> = {
        control: (base) => ({
            ...base,
            backgroundColor: 'var(--secondary-bg)',
            borderColor: 'var(--border-color)',
            color: 'var(--primary-text)',
            boxShadow: 'none',
            '&:hover': {
                borderColor: 'var(--accent-hover)',
            },
        }),
        menu: (base) => ({
            ...base,
            backgroundColor: 'var(--secondary-bg)',
        }),
        option: (base, {isFocused, isSelected}) => ({
            ...base,
            backgroundColor: isSelected
                ? 'var(--accent)'
                : isFocused
                    ? 'var(--accent-hover)'
                    : 'var(--secondary-bg)',
            color: isSelected || isFocused ? 'var(--button-text)' : 'var(--primary-text)',
        }),
        multiValue: (base) => ({
            ...base,
            backgroundColor: 'var(--accent-hover)', // Adjust for a highlighted background
            color: 'var(--button-text)', // Text color for the selected item
        }),
        multiValueLabel: (base) => ({
            ...base,
            color: 'var(--button-text)', // Text color inside the chip
        }),
        multiValueRemove: (base) => ({
            ...base,
            color: 'var(--button-text)', // Close button color
            '&:hover': {
                backgroundColor: 'var(--accent)',
                color: 'var(--primary-text)', // Change color on hover
            },
        }),
        placeholder: (base) => ({
            ...base,
            color: 'var(--primary-text)', // Placeholder text color
        }),
        input: (base) => ({
            ...base,
            color: 'var(--primary-text)', // Input text color
        }),
    };


    return (
        <div id="projects" className="p-8">
            <h1 className="text-3xl font-bold mb-6">{t('projects.title')}</h1>

            <div className="flex flex-col md:flex-row gap-4 mb-6">
                {/* Filter by Category */}
                <div className="w-full md:w-1/2">
                    <label className="block text-sm font-medium mb-2">
                        Filter by Category
                    </label>
                    <Select
                        options={categoryOptions}
                        isMulti
                        placeholder="Select categories"
                        styles={customStyles}
                        onChange={(selectedOptions) =>
                            setSelectedCategories(selectedOptions || [])
                        }
                    />

                </div>

                {/* Filter by Skill */}
                <div className="w-full md:w-1/2">
                    <label className="block text-sm font-medium mb-2">
                        Filter by Skill
                    </label>
                    <Select
                        options={skillOptions}
                        isMulti
                        placeholder="Select skills"
                        styles={customStyles}
                        onChange={(selectedOptions) =>
                            setSelectedSkills(selectedOptions || [])
                        }
                    />
                </div>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filteredProjects.map((project) => (
                    <article
                        key={project.id}
                        className="border p-4 rounded-lg shadow hover:shadow-lg transition flex flex-col justify-between"
                        aria-labelledby={`project-title-${project.id}`}
                    >
                        <div>
                            <h2 id={`project-title-${project.id}`} className="text-xl font-semibold">
                                {project.title}
                            </h2>
                            <p className="text-gray-600">{project.description}</p>
                        </div>
                        <Link
                            to={`/projects/${project.id}`}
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
