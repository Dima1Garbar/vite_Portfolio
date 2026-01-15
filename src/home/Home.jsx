import "../styles/home.css"
import heroImg from '../../img/photo_2025-11-05_17-26-55.jpg'
import React, { useState, useEffect, forwardRef } from "react"

const Home = forwardRef((props, ref) => {
    const [icons, setIcons] = useState([]);
    const [currentIcon, setCurrentIcon] = useState(0);

    useEffect(() => {
        async function loadData (){
            try {
                const responce = await fetch("/componentsImgs.json");
                const objData = {};
                const jsonData = await responce.json();
                await jsonData.forEach(item => {
                    objData[item.id] = item.url;
                });
                setIcons(objData);
            } catch (error) {
               console.error("Error: ", error);
            }
        }
        loadData();
    }, []);

    function switchCarouselIcon (direction ) {
        const ObjLenght = Object.keys(icons).length
        setCurrentIcon(prev => {
            if (direction  === 'left'){
                return prev === 0 ? ObjLenght - 1 : prev - 1;}
            return prev === ObjLenght - 1 ? 0 : prev + 1;
        })
    }

    return (
        <section ref={ref} className="home__page"> {}
            <div className="home__page__hero">
                <h2 className="hero__heading">Dmytro Harbar</h2>
                <div className="hero__biography hero--box-style">
                    <h3 className="biography__title  section__title--gradient">BIOGRAPHY</h3>
                    <p className="biography__description">
                        <span> I’m a frontend developer who enjoys turning complex ideas into simple, intuitive interfaces. <br />  <br />I enjoy turning complex 
                            I focus on clean code, responsive layouts, and smooth user interactions.
                        </span>
                    </p>
                </div>
                <img src={heroImg} className="hero__image" alt="Missed"/>
                <div className="hero__skills hero--box-style">
                    <div className="skills skills__list--size">
                        <h3 className="skills__title title--style section__title--gradient">Skills</h3>
                        <ol className="skills__list--style">
                            <li className="item--style">JavaScript</li>
                            <li className="item--style">React</li>
                            <li className="item--style">HTML + CSS</li>
                        </ol>
                    </div>
                    <div className="carousel skills__list--size">
                        <button 
                            className="carousel__button--left carousel--button"
                            onClick={() => switchCarouselIcon('left')}
                        ></button>
                        <img src={icons[currentIcon + 1]} className="carousel__image" alt="carousel" />
                        <button 
                            className="carousel__button--right carousel--button"
                            onClick={() => switchCarouselIcon('right')}
                        ></button>
                    </div>
                </div>
                <div className="hero--box-style">
                    <h3 className="work__title title--style">How I <span className="section__title--gradient">Work</span></h3>
                    <ol className="work__list skills__list--style">
                        <li className="item--style">Understand the task</li>
                        <li className="item--style">Plan component structure</li>
                        <li className="item--style">Build clean UI</li>
                        <li className="item--style">Add interactions</li>
                        <li className="item--style">Optimize and refactor</li>
                    </ol>
                </div>
           </div>
        </section>
    )
})

export default Home;
