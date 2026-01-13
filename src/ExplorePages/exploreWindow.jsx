import "../Styles/exploreWindow.css"

function exploreWindow ({url, description }){
    return (
        <div className="explore__window">
            <img className="window__image" src={url} alt="Missed"></img>
            <a href="">{description}</a>
    </div>
    )
}

export default exploreWindow