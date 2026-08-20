import '../ui/Home.css';
import { Link } from 'react-router-dom';
import Featurebooks from '../pages/Featurebooks';
import Category from '../pages/Category';
import Footer from '../pages/Footer';

function Home() {
    return (
        <>
            <div className="section">
                <div className="container">
                    <div className="part-one">
                        <div className="title">
                            <h2>Find Your Book</h2>
                            <p>Search for books by title, author, or ISBN</p>
                        </div>
                        <div className="start-search">
                            <Link className="start" to="/search">Start Search</Link>
                        </div>
                    </div>
                </div>
            </div>

            <Featurebooks />
            <Category />
            <Footer />
        </>
    );
}

export default Home;
