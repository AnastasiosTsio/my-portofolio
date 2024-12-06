import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {Link, useLocation, useNavigate} from "react-router-dom";

export default function Header() {
    const {t, i18n} = useTranslation();
    const [darkMode, setDarkMode] = useState(false);
    const [scrollToProjectsAfterNavigation, setScrollToProjectsAfterNavigation] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    const toggleDarkMode = () => {
        const htmlElement = document.documentElement;
        const newTheme = darkMode ? "light" : "dark";
        htmlElement.setAttribute("data-theme", newTheme);
        setDarkMode(!darkMode);
    };

    const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
        e.preventDefault();
        if (location.pathname !== "/") {
            // Set the flag to scroll after navigation
            setScrollToProjectsAfterNavigation(true);
            navigate("/");
        } else {
            scrollToProjects();
        }
    };

    const scrollToProjects = () => {
        const projectsSection = document.getElementById("projects");
        if (projectsSection) {
            projectsSection.scrollIntoView({behavior: "smooth"});
        }
    };

    useEffect(() => {
        if (scrollToProjectsAfterNavigation && location.pathname === "/") {
            scrollToProjects();
            setScrollToProjectsAfterNavigation(false);
        }
    }, [location.pathname, scrollToProjectsAfterNavigation]);

    const changeLanguage = (language: string) => {
        i18n.changeLanguage(language);
    };

    return (
        <header className="p-4 flex items-center justify-between">
            <h1 className="text-2xl font-bold">
                <Link to="/">{t("header.title")}</Link>
            </h1>
            <nav className="flex items-center space-x-4">
                <a
                    href="#projects"
                    onClick={handleScrollToProjects}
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
