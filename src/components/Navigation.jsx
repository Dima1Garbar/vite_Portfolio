import "../styles/navigation.css";
import { useTheme } from "../components/ThemeContext.jsx";

function Navigation() {

    const { theme, toggleTheme } = useTheme();

    return (
        <nav className="navigation__bar">
            <button className="navigation__bar__btn navigation__bar__btn--swap" onClick={toggleTheme}>
                {theme === "dark" ? "Light" : "Dark"}
            </button>

            <button className="navigation__bar__btn navigation__bar__btn--contact">
                Let's talk
            </button>

            <button className="navigation__bar__btn navigation__bar__btn--menu">
                Menu
            </button>
        </nav>
    )
};

export default Navigation;