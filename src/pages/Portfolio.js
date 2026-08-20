import '../ui/Portfolio.css';
import { Link } from 'react-router-dom';
import image from '../images/image.png';
import photoo from '../pages/imagee.png';
import Footer from './Footer';

const collections = [
    {
        cover: image,
        title: "Modern Classics",
        blurb: "Contemporary novels already being talked about the way we talk about the classics.",
        tags: ["The Midnight Library", "Educated", "The Song of Achilles"],
    },
    {
        cover: photoo,
        title: "Page-Turner Thrillers",
        blurb: "Twisty, fast-paced reads for when you want to finish a book in a weekend.",
        tags: ["The Silent Patient", "Where the Crawdads Sing"],
    },
    {
        cover: image,
        title: "Mind & Habits",
        blurb: "Practical, well-researched non-fiction on building a better everyday life.",
        tags: ["Atomic Habits", "Deep Work"],
    },
    {
        cover: photoo,
        title: "Voices & Memoirs",
        blurb: "True stories, told first-hand, from lives very different from your own.",
        tags: ["Educated", "Becoming"],
    },
];

function Portfolio() {
    return (
        <>
            <div className="portfolio-hero">
                <div className="container">
                    <span className="section-eyebrow">Portfolio</span>
                    <h1 className="section-heading portfolio-title">Collections we've curated</h1>
                    <p className="section-sub portfolio-sub">
                        A look at the shelves our team puts together by hand, a small sample of
                        how we group books on BookSearch so browsing feels less like scrolling
                        and more like walking down an aisle.
                    </p>
                </div>
            </div>

            <div className="portfolio-grid-section">
                <div className="container">
                    <div className="portfolio-grid">
                        {collections.map((c, i) => (
                            <div className="portfolio-card" key={i}>
                                <div className="portfolio-cover">
                                    <img src={c.cover} alt={c.title} />
                                </div>
                                <div className="portfolio-body">
                                    <h3>{c.title}</h3>
                                    <p>{c.blurb}</p>
                                    <div className="portfolio-tags">
                                        {c.tags.map((t, j) => (
                                            <span key={j}>{t}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="portfolio-cta">
                        <p>Want to build your own shelf?</p>
                        <Link to="/search" className="portfolio-cta-btn">Search The Full Catalog</Link>
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default Portfolio;
