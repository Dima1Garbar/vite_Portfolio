import "../styles/projectCase.css"
import preview from "..//../img/photo_2026-01-11_14-28-02.jpg"
import gitImg from "..//../img/github-6980894_1280.png"

function ProjectCase () {

    const gitLink = "https://github.com/Dima1Garbar/vite_Portfolio";

    return (
        <div className="case__page gray--page ">
            <h1 className="project__title title--size"> Project Case <span className="section__title--gradient">Study</span></h1>
            <img src={preview} className="project__preview" alt="Missed"></img>
            <div className="project__description project--block">
                <h3 className="title--style section__title--gradient">Description</h3>
                <p className="description__text">This project is a modern fronted portfolio case study
                focused on cleam UI, smooth interactions, and clear content structure. The main goal
                was to create a visually strong presentation that highlights the project itself while 
                maintaining readability and performance.<br/>
                Special attention was given to responsive behavior, compontnt structure, and user 
                experience across different screen sizes.<br/>
                The project features a responsive design, interactive elements, 
                and is built using React
                </p>
            </div>
            <div className="project__components ">
                <div className="components__used project--block">
                    <h3 className="title--style">What I <span className="section__title--gradient">Used</span></h3>
                    <ol className="skills__list--style">
                        <li className="item--style">React</li>
                        <li className="item--style">Fetch API</li>
                        <li className="item--style">Modal Window</li>
                        <li className="item--style">React Router</li>
                        <li className="item--style">CSS</li>
                    </ol>
                </div>
                <div className="components_features project--block">
                    <h3 className="title--style ection__title--gradient">Key <span className="section__title--gradient">Features</span></h3>
                    <ol className="skills__list--style">
                        <li className="components__item item--style">Responsive design</li>
                        <li className="components__item item--style">Dynamic project filtering</li>
                        <li className="components__item item--style">Interactive modals</li>
                        <li className="components__item item--style">Client-side routing</li>
                    </ol>
                </div>
            </div>
            <div className="project_hooks project--block">
                <h3 className="title--style">React <span className="section__title--gradient">Hooks</span></h3>
                <ol className="hooks__list skills__list--style">
                    <li className="item--style">useState</li>
                    <li className="item--style">useEffect</li>
                    <li className="item--style">useRef</li>
                    <li className="item--style">useMemo</li>
                    <li className="item--style">useContext</li>
                </ol>
            </div>
            <div className="project__buutons">
                <button className="project__live project__buutons--style">Live Demo</button>
                <a href={gitLink} 
                    target="_blank"
                    className="disable--text-decoration ">
                    <button className="project__github project__buutons--style">
                        <img className="github__img" src={gitImg} alt="Missed"/>
                        GitHub Code
                        </button>
                    </a>
            </div>
        </div>
    )
}

export default ProjectCase