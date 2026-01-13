import "../Styles/projectCase.css"
import preview from "..//../img/photo_2026-01-11_14-28-02.jpg"

function projectCase () {
    return (
        <div className="case__page gray--page ">
            <h1 className="project__title title--size"> Project Case <span className="section__title--gradient">Study</span></h1>
            <img src={preview} className="project__preview" alt="Missed"></img>
        </div>
    )
}

export default projectCase