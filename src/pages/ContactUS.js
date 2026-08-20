import '../ui/Contactus.css'
import Footer from './Footer'
import { useState } from 'react'

function ContactUS() {
    const initialForm = { name: "", email: "", subject: "", message: "" };
    const [form, setForm] = useState(initialForm);
    const [sent, setSent] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSend = (e) => {
        e.preventDefault();
        setSent(true);
    };

    const handleCancel = () => {
        setForm(initialForm);
        setSent(false);
    };

    return (
        <>
            <div className="background">
                <div className="container">
                    <div className="screen">
                        <div className="screen-header">
                            <div className="screen-header-left">
                                <div className="screen-header-button close"></div>
                                <div className="screen-header-button maximize"></div>
                                <div className="screen-header-button minimize"></div>
                            </div>
                            <div className="screen-header-right">
                                <div className="screen-header-ellipsis"></div>
                                <div className="screen-header-ellipsis"></div>
                                <div className="screen-header-ellipsis"></div>
                            </div>
                        </div>
                        <div className="screen-body">
                            <div className="screen-body-item left">
                                <div className="app-title">
                                    <span>CONTACT US</span>
                                </div>
                                <div className="app-contact">CONTACT INFO : +62 81 314 928 595</div>
                            </div>
                            <div className="screen-body-item">
                                <form className="app-form" onSubmit={handleSend}>
                                    <div className="app-form-group">
                                        <input
                                            className="app-form-control"
                                            name="name"
                                            placeholder="Name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="app-form-group">
                                        <input
                                            className="app-form-control"
                                            type="email"
                                            name="email"
                                            placeholder="Email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    <div className="app-form-group">
                                        <input
                                            className="app-form-control"
                                            name="subject"
                                            placeholder="SUBJECT"
                                            value={form.subject}
                                            onChange={handleChange}
                                        />
                                    </div>
                                    <div className="app-form-group message">
                                        <input
                                            className="app-form-control"
                                            name="message"
                                            placeholder="MESSAGE"
                                            value={form.message}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                    {sent && (
                                        <p style={{ color: "#a3e635", fontSize: "13px", marginBottom: "10px" }}>
                                            Thanks {form.name || "there"}, your message has been received.
                                        </p>
                                    )}
                                    <div className="app-form-group buttons">
                                        <button type="button" className="app-form-button1" onClick={handleCancel}>CANCEL</button>
                                        <button type="submit" className="app-form-button2">SEND</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    )
}

export default ContactUS
