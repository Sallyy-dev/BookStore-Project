import '../ui/Footer.css';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';

function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className="bs-footer text-light py-5">
            <div className="container">
                <div className="row g-4">

                    <div className="col-lg-4 col-md-6">
                        <h5 className="mb-4">BookSearch</h5>
                        <p className="mb-4">
                            We are dedicated to helping readers find the right book, fast,
                            through search that actually respects your time.
                        </p>
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <h5 className="mb-4">Quick Links</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/" className="footer-link">Home</Link></li>
                            <li className="mb-2"><Link to="/about" className="footer-link">About</Link></li>
                            <li className="mb-2"><Link to="/services" className="footer-link">Services</Link></li>
                            <li className="mb-2"><Link to="/portfolio" className="footer-link">Portfolio</Link></li>
                            <li className="mb-2"><Link to="/contact" className="footer-link">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="col-lg-2 col-md-6">
                        <h5 className="mb-4">Explore</h5>
                        <ul className="list-unstyled">
                            <li className="mb-2"><Link to="/search" className="footer-link">Search Books</Link></li>
                            <li className="mb-2"><a href="/#" className="footer-link">Categories</a></li>
                            <li className="mb-2"><a href="/#" className="footer-link">Featured Books</a></li>
                        </ul>
                    </div>

                    <div className="col-lg-4 col-md-6">
                        <h5 className="mb-4">Contact Info</h5>
                        <ul className="list-unstyled">
                            <li className="mb-3 footer-contact-row">
                                <MapPin size={16} className="me-2" />
                                123 Business Street, New York, NY 10001
                            </li>
                            <li className="mb-3 footer-contact-row">
                                <Phone size={16} className="me-2" />
                                <a href="tel:+6281314928595" className="footer-link">+62 81 314 928 595</a>
                            </li>
                            <li className="mb-3 footer-contact-row">
                                <Mail size={16} className="me-2" />
                                <a href="mailto:contact@booksearch.com" className="footer-link">contact@booksearch.com</a>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="row mt-5">
                    <div className="col-12">
                        <div className="text-center">
                            <p className="mb-0">&copy; {year} BookSearch. All rights reserved.</p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
