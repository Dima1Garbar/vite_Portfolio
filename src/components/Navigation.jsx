import "../styles/navigation.css";
import { useTheme } from "./ThemeContext.jsx";
import Menu from "./Menu.jsx";

function Navigation({ onContact, onHome, onExplore, onProject }) {
    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navigation__bar">
            <button
                className="navigation__bar__btn navigation__bar__btn--swap"
                onClick={toggleTheme}
            >
                {theme === "dark" ? "Light" : "Dark"}
            </button>

            <button
                className="navigation__bar__btn navigation__bar__btn--contact"
                onClick={onContact} 
            >
                Let's talk
            </button>

            <Menu
                onHome={onHome}
                onExplore={onExplore}
                onProject={onProject}
                onContact={onContact}
            />
        </nav>
    );
};

export default Navigation;
