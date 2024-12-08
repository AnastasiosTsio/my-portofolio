import {useEffect, useState} from "react";
import {useTranslation} from "react-i18next";
import {Link, useLocation, useNavigate} from "react-router-dom";

export default function Header() {
    const {t, i18n} = useTranslation();
    const [darkMode, setDarkMode] = useState(false);
    const [scrollToSectionAfterNavigation, setScrollToSectionAfterNavigation] = useState<string | null>(null);
    const navigate = useNavigate();
    const location = useLocation();

    const toggleDarkMode = () => {
        const htmlElement = document.documentElement;
        const newTheme = darkMode ? "light" : "dark";
        htmlElement.setAttribute("data-theme", newTheme);
        setDarkMode(!darkMode);
    };

    const handleScrollToSection = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>, sectionId: string) => {
        e.preventDefault();
        if (location.pathname !== "/") {
            // Set the section to scroll after navigation
            setScrollToSectionAfterNavigation(sectionId);
            navigate("/");
        } else {
            scrollToSection(sectionId);
        }
    };

    const scrollToSection = (sectionId: string) => {
        const sectionElement = document.getElementById(sectionId);
        if (sectionElement) {
            sectionElement.scrollIntoView({behavior: "smooth"});
        }
    };

    useEffect(() => {
        if (scrollToSectionAfterNavigation && location.pathname === "/") {
            scrollToSection(scrollToSectionAfterNavigation);
            setScrollToSectionAfterNavigation(null);
        }
    }, [location.pathname, scrollToSectionAfterNavigation]);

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
                    href="#about"
                    onClick={(e) => handleScrollToSection(e, "about")}
                    className="hover:underline"
                >
                    {t("header.about")}
                </a>
                <a
                    href="#projects"
                    onClick={(e) => handleScrollToSection(e, "projects")}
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
