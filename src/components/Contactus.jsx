const  Contactus = () =>{
    return(
        <div className="Contactus">
            <h1>Contact us</h1>
            <p>Have questions? We will answer</p>

            <form  className="contact-form">
                <input type="text" placeholder="Name?" required/>
                <input type="email"
                placeholder="Message"
                required />
                <button type="submit">Send Message</button>
            </form>
        </div>
    )
}

export default Contactus;