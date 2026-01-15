import "../styles/footer.css"


function Footer(){
    return <footer className="footer__page">
        <hr className="footer_line"></hr>
        <div className="footer__items">
            <div className="footer__items__hero">
                <h4 className="items__hero__name">Dmytro Harbar</h4>
                <p>Frontend Developer</p>
            </div>
            <p className="footer__text section__title--gradient">Let's builld something meaningful together.</p>
            <ol className="footer__items__links">
                <li><a>Contact</a></li>
                <li>GitHun</li>
                <li>Linkedin</li>
            </ol>
        </div>
    </footer>
}

export default Footer