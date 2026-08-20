import '../ui/Services.css';
import { Search, LibraryBig, LayoutGrid, Star, Mail, Sparkles } from "lucide-react";
import { Link } from 'react-router-dom';
import Footer from './Footer';

const services = [
    {
        icon: Search,
        title: "Smart Book Search",
        text: "Look up a book by title, author or ISBN and get matching results pulled live from the open library catalog.",
    },
    {
        icon: LibraryBig,
        title: "Full Book Profiles",
        text: "Every result opens into a details page with cover art, author, first publish date and a real description.",
    },
    {
        icon: LayoutGrid,
        title: "Category Browsing",
        text: "Not sure what you're after? Browse curated categories to explore genres you already love, and a few you might not.",
    },
    {
        icon: Star,
        title: "Featured Shelves",
        text: "A rotating selection of featured titles on the homepage, picked to surface books worth a second look.",
    },
    {
        icon: Sparkles,
        title: "Fast, Free, No Clutter",
        text: "No account, no paywall. Search results load in seconds so you spend your time reading, not waiting.",
    },
    {
        icon: Mail,
        title: "Real Human Support",
        text: "Found a bug, missing cover, or have a suggestion? Reach the team directly through our contact page.",
    },
];

function Services() {
    return (
        <>
            <div className="services-hero">
                <div className="container">
                    <span className="section-eyebrow">Services</span>
                    <h1 className="section-heading services-title">Everything BookSearch does for you</h1>
                    <p className="section-sub services-sub">
                        BookSearch is built around one job, connecting you with the right book, fast.
                        Here is everything that goes into making that happen.
                    </p>
                </div>
            </div>

            <div className="services-grid-section">
                <div className="container">
                    <div className="services-grid">
                        {services.map((s, i) => {
                            const Icon = s.icon;
                            return (
                                <div className="service-card" key={i}>
                                    <div className="service-icon">
                                        <Icon size={26} />
                                    </div>
                                    <h3>{s.title}</h3>
                                    <p>{s.text}</p>
                                </div>
                            );
                        })}
                    </div>

                    <div className="services-cta">
                        <h2>Ready to find your next book?</h2>
                        <Link to="/search" className="services-cta-btn">Start Searching</Link>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Services;
