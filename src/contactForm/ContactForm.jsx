import "../styles/contactForm.css"

import { useState, forwardRef } from "react";
const ContactForm = forwardRef((props, ref) => {
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData(prev => ({
        ...prev,
        [name]: value,
        }));
    }

    function handleSubmit(e) {
        e.preventDefault();
        console.log(formData); // тут будеш відправляти на бекенд
    }

    return (        
        <section ref={ref} className="contact__page gray--page">
            <div className="contact__description">
                <h2 className="description__title title--size">Let's <span className="section__title--gradient">Work</span> Together</h2>
                <p className="description_text">I'm open to new opportunities and interesting frontend projects.</p>
            </div>
            <form  onSubmit={handleSubmit} className="conatct__block">
                <input 
                    className="contact__box--input"
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    />

                <input
                    className="contact__box--input"
                    type="email"
                    name="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <textarea
                    className="contact__box__textarea contact__box--input"
                    name="message"
                    placeholder="Your message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    />

                 <button className="contact_button" type="submit">Send Message</button>
            </form >
        </section>
    )
})

export default ContactForm