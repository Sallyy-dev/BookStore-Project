import { Search } from "lucide-react"
import '../ui/Home.css';
import Booklist from "./Book-list";
import { useEffect, useState } from "react";
import '../ui/Searchpage.css'
import Footer from '../pages/Footer'

function Searchbutton(){


    const[searchbook,setSearchbook]=useState("");
        const[book,setbook]=useState([]);
        const [loading, setLoading] = useState(false);

        const fetchBook = ()=>{
            setLoading(true);
            fetch(`https://openlibrary.org/search.json?q=${(searchbook)}`)
            .then((Response)=>Response.json())
            .then((data)=>{
                setbook(data.docs)
                setLoading(false);
            })
            .catch(() => {
                setLoading(false);
              });
        }

        const reloadSearch = (w) =>{
            w.preventDefault(); 
            fetchBook ();
        }
    
    
        useEffect(()=>{
           // Only run once on mount to load an initial set of books;
           // further searches are triggered by the user via reloadSearch.
           fetchBook();
        // eslint-disable-next-line react-hooks/exhaustive-deps
        },[])
    return(
        <>
        <div className="searchPage">
             <div className="part-one">
        <div className="title">
            <h2>Find Your Book</h2>
            <p>Search for books by title, author, or ISBN</p>
        </div>
        <div className="search">
            <div className="input-search">

                    <div className="search-icon">
                  <Search className="icon" />
                </div>

                <div className="form">
                <form  onSubmit={reloadSearch }>
                    <input type="text" value={searchbook} placeholder="Search For Book..." onChange={(e)=>setSearchbook(e.target.value)}></input>
                </form>
            </div>
            
            </div>

            <div className="search-button">
                <button onClick={reloadSearch }>Search</button>
            </div>
            </div>
        </div>
        </div>
        {loading ? (
        <p style={{ textAlign: "center", marginTop: "10px"  ,fontSize:"20px"}}>Loading...</p>
      ) : (
        <Booklist ele={book} />
      )}
        <Footer />
        </>
    )
}

export default Searchbutton;