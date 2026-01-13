import React, { useState, useEffect, useMemo } from "react"

import "../Styles/explorePage.css"

import ExploreWindow from "./exploreWindow.jsx"

function explorePage (){

    const [currentIcons, setCurrentIcon] = useState(0);
    const [exploreItems, setExploreItems] = useState([]);

    const nextIcons = useMemo(() => {
        return exploreItems.length ? (currentIcons + 1) % exploreItems.length : 0;
            }, [currentIcons, exploreItems.length]);


    useEffect(() => {
        async function loadData (){
            try {
                const responce = await fetch("/explorePageImages.json");
                setExploreItems(await responce.json());
            } catch (error) {
               console.error("Error: ", error);
                }
        }
        loadData();
    }, []);

    function switchCarouselIcon(dir) {
        if (!exploreItems.length) return;

        setCurrentIcon(prev => {
            const last = exploreItems.length - 1;
            return dir === "left" ? (prev === 0 ? last : prev - 1) : (prev === last ? 0 : prev + 1);
        });
        }

    
    return (
        <div className="explore__page gray--page">
            <div className="page__descriptions ">
                <h2 className="descriptions__title title--size">Explore <span className="section__title--gradient">Project</span></h2>
                <p className="descriptions__text project--block">
                    A modern frontend portfolio focused on clean design, clear structure, and usability.
                    The project highlights responsive layouts, reusable components, and thoughtful UI interactions, 
                    demonstrating a practical approach to real-world frontend development.
                </p>
            </div>
            
            <div className="explore__windows">
                <ExploreWindow url={exploreItems[currentIcons]?.url} description={exploreItems[currentIcons]?.description} />
                <ExploreWindow url={exploreItems[nextIcons]?.url} description={exploreItems[nextIcons]?.description}/>
            </div>
            <div className="explore__carousel skills__list--size">
                <button 
                    className="carousel__button--left carousel--button"
                    onClick={() => switchCarouselIcon('left')}
                    ></button>
                <button 
                    className="carousel__button--right carousel--button"
                    onClick={() => switchCarouselIcon('right')}
                    ></button>
            </div>
        </div>
    )
}

export default explorePage