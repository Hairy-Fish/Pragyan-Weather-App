import { useState } from "react";

function Contact() {

    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {

        e.preventDefault();

        setSubmitted(true);

    };

    return (

        <div className="page">

            <div className="particles">

                <span>✦</span>
                <span>•</span>
                <span>✧</span>
                <span>•</span>
                <span>✦</span>
                <span>·</span>

            </div>

            <div className="page-content">

                <p className="small-text">
                    We'd love to hear from you
                </p>

                <h1>
                    Get in Touch
                </h1>

                <p className="page-description">

                    Have a question, suggestion or feedback?
                    Fill out the form below and send us a message.

                </p>

                <form
                    className="contact-form"
                    onSubmit={handleSubmit}
                >

                    <label>
                        Name
                    </label>

                    <input
                        type="text"
                        placeholder="Enter your name"
                        required
                    />

                    <label>
                        Email
                    </label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        required
                    />

                    <label>
                        Message
                    </label>

                    <textarea
                        rows="5"
                        placeholder="Write your message..."
                        required
                    ></textarea>

                    <button type="submit">
                        Send Message
                    </button>

                    {submitted && (

                        <p className="success-message">
                            Your message has been sent!
                        </p>

                    )}

                </form>

            </div>

        </div>
    );
}

export default Contact;