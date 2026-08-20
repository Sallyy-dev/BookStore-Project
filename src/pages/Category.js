import { BookOpen, Skull, Heart, Rocket, Landmark, Sparkles } from "lucide-react"
import '../ui/Category.css'

const categories = [
    { icon: BookOpen, name: "Fiction", example: "The Silent Patient by Alex Michaelides" },
    { icon: Skull, name: "Thriller", example: "Gone Girl by Gillian Flynn" },
    { icon: Heart, name: "Romance", example: "The Notebook by Nicholas Sparks" },
    { icon: Rocket, name: "Sci-Fi", example: "Project Hail Mary by Andy Weir" },
    { icon: Landmark, name: "History", example: "Sapiens by Yuval Noah Harari" },
    { icon: Sparkles, name: "Self-Help", example: "Atomic Habits by James Clear" },
];

function Category() {
    return (
        <div className="category">
            <div className="container">
                <div className="cate-title">
                    <h3>Browse by Category</h3>
                    <p>Explore our vast collection of books across popular genres and categories</p>
                </div>
                <div className="cate-cards">
                    {categories.map((c, i) => {
                        const Icon = c.icon;
                        return (
                            <div className="cate-card1" key={i}>
                                <div className="cate-icon">
                                    <Icon size={32} />
                                </div>
                                <div className="cate-detail">
                                    <h3>{c.name}</h3>
                                    <p>{c.example}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

export default Category;
