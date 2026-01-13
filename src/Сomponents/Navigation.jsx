import "../Styles/navigation.css";

function Navigation() {
    return (
        <div className="navigation__bar">
            <button className="navigation__bar__btn navigation__bar__btn--swap">
                Day
            </button>

            <button className="navigation__bar__btn navigation__bar__btn--contact">
                Let's talk
            </button>

            <button className="navigation__bar__btn navigation__bar__btn--menu">
                Menu
            </button>
        </div>
    )
};

export default Navigation;