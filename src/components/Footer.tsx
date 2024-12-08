import {useState} from "react";
import Switch from "react-switch";

export default function Footer() {
    const [darkMode, setDarkMode] = useState(false);

    const toggleDarkMode = () => {
        const htmlElement = document.documentElement;
        const newTheme = darkMode ? "light" : "dark";
        htmlElement.setAttribute("data-theme", newTheme);
        setDarkMode(!darkMode);
    };

    return (
        <footer className="p-4 text-center">
            <div className="flex justify-between items-center">
                <p className="text-sm">© 2024 My Portfolio. All rights reserved.</p>
                <Switch
                    checked={darkMode}
                    onChange={toggleDarkMode}
                    onColor="#3b82f6"
                    offColor="#cccccc"
                    checkedIcon={
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "100%",
                                fontSize: 12,
                                color: "#fff",
                            }}
                        >
                            ☀️
                        </div>
                    }
                    uncheckedIcon={
                        <div
                            style={{
                                display: "flex",
                                justifyContent: "center",
                                alignItems: "center",
                                height: "100%",
                                fontSize: 12,
                                color: "#fff",
                            }}
                        >
                            🌙
                        </div>
                    }
                    handleDiameter={20}
                    height={24}
                    width={48}
                />
            </div>
        </footer>
    );
}