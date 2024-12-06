import {useState} from "react";
import {useTranslation} from "react-i18next";
import {Link, useNavigate} from "react-router-dom";

export default function Header() {
    const {t, i18n} = useTranslation();
    const [darkMode, setDarkMode] = useState(false);

    const toggleDarkMode = () => {
        const htmlElement = document.documentElement;
        const newTheme = darkMode ? "light" : "dark";
        htmlElement.setAttribute("data-theme", newTheme);
        setDarkMode(!darkMode);
    };

    const navigate = useNavigate();

    const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault(); // Prevent default anchor behavior
        navigate("/"); // Ensure we're on the correct route
        setTimeout(() => {
            const projectsSection = document.getElementById("projects");
            if (projectsSection) {
                projectsSection.scrollIntoView({behavior: "smooth"});
            }
        }, 0); // Delay to allow route change
    };


    const changeLanguage = (language: string) => {
        i18n.changeLanguage(language);
    };

    return (
        <header
            className="p-4 flex items-center justify-between">
            {/* Title on the left */}
            <h1 className="text-2xl font-bold">
                <Link to="/">{t("header.title")}</Link>
            </h1>

            {/* Navigation on the right */}
            <nav className="flex items-center space-x-4">
                <a
                    href="#projects" // Preserve semantic structure
                    onClick={handleScrollToProjects} // Programmatically scroll
                    className="hover:underline"
                >
                    {t("header.projects")}
                </a>
                <select
                    onChange={(e) => changeLanguage(e.target.value)}
                    className="px-2 py-1 rounded"
                    aria-label={t("header.language")}
                >
                    <option value="en">English</option>
                    <option value="fr">Français</option>
                </select>
                <button
                    onClick={toggleDarkMode}
                    className="px-3 py-1 rounded-full"
                    aria-label={t("header.darkMode")}
                >
                    {darkMode ? t("header.lightMode") : t("header.darkMode")}
                </button>
            </nav>
        </header>
    );
}

