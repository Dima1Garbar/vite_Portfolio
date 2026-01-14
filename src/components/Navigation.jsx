import "../styles/navigation.css";

function Navigation() {
    return (
        <navigator className="navigation__bar">
            <button className="navigation__bar__btn navigation__bar__btn--swap">
                Day
            </button>

            <button className="navigation__bar__btn navigation__bar__btn--contact">
                Let's talk
            </button>

            <button className="navigation__bar__btn navigation__bar__btn--menu">
                Menu
            </button>
        </navigator>
    )
};

export default Navigation;