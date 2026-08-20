
import { Link } from 'react-router-dom';
import '../ui/Booklist.css';
import Footer from '../pages/Footer'

function Booklist(props) {
    const { ele } = props;

    if (!ele || ele.length === 0) {
        return null;  
    }

    return (
        <>
        <div className="List-of-cards">
            <div className="cards">
                {ele.slice(0, 10).map((b, id) => {
                    let author = "Unknown Author";
                    if (b.author_name) {
                        author = b.author_name.join(", ");
                    }

                    let coverUrl = "";
                    if (b.cover_i) {
                        coverUrl = `https://covers.openlibrary.org/b/id/${b.cover_i}-L.jpg`;
                    }

                    return (
                        <div className="card-of-list" key={id}>
                            <div className="card-image">
                                <img src={coverUrl || 'default-cover.jpg'} alt="cover" />
                            </div>
                            <div className='card-data'>
                            <h3>{author}</h3>
                            <p>{b.title}</p>
                      
                            <Link className="detils" to={`${b.key}`}>View Details</Link>
                        </div>
                        </div>
                    );
                })}
            </div>
        </div>
        </>
    );
}
<Footer />

export default Booklist;
