import "../styles/exploreWindow.css"

function ExploreWindow ({url, description }){
    return (
        <div className="explore__window">
            <img className="window__image" src={url} alt="Missed"></img>
            <a href="">{description}</a>
    </div>
    )
}

export default ExploreWindow