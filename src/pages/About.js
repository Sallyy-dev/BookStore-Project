import '../ui/About.css';
import { BookOpen, Users, Sparkles, Heart } from "lucide-react";
import Footer from './Footer';

const stats = [
    { icon: BookOpen, value: "20M+", label: "Titles indexed" },
    { icon: Users, value: "120K+", label: "Readers served" },
    { icon: Sparkles, value: "40+", label: "Genres covered" },
    { icon: Heart, value: "4.8/5", label: "Reader rating" },
];

const values = [
    {
        title: "Search that respects your time",
        text: "One box, real results. Type a title, an author, or an ISBN and we search the open library catalog instantly, no clutter in the way.",
    },
    {
        title: "Every book, in context",
        text: "We show you the cover, the author, the first publish date and a real description, so you know what you're picking up before you commit.",
    },
    {
        title: "Built for browsing, not just buying",
        text: "Categories and featured shelves are there so you can wander and discover, the way a good bookstore lets you.",
    },
];

function About() {
    return (
        <>
            <div className="about-hero">
                <div className="container">
                    <span className="section-eyebrow">About BookSearch</span>
                    <h1 className="section-heading about-title">A bookstore built around the search box</h1>
                    <p className="section-sub about-sub">
                        BookSearch started as a simple question: why is finding a good book online
                        harder than finding almost anything else? So we built a place where searching,
                        browsing and reading about books is fast, honest and genuinely enjoyable.
                    </p>
                </div>
            </div>

            <div className="about-stats">
                <div className="container about-stats-grid">
                    {stats.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <div className="about-stat-card" key={i}>
                                <Icon className="about-stat-icon" size={26} />
                                <h3>{s.value}</h3>
                                <p>{s.label}</p>
                            </div>
                        );
                    })}
                </div>
            </div>

            <div className="about-values">
                <div className="container">
                    <span className="section-eyebrow">What we care about</span>
                    <h2 className="section-heading">The principles behind the product</h2>
                    <div className="about-values-grid">
                        {values.map((v, i) => (
                            <div className="about-value-card" key={i}>
                                <span className="about-value-index">{String(i + 1).padStart(2, "0")}</span>
                                <h3>{v.title}</h3>
                                <p>{v.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <Footer />
        </>
    );
}

export default About;
