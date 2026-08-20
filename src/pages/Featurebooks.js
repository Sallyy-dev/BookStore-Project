import image from '../images/image.png'
import photoo from '../pages/imagee.png'
import { Star } from "lucide-react"

import '../ui/Featurebooks.css'
import { Link } from 'react-router-dom';
const featuredBooks = [
    {
      id: 1,
      title: "The Midnight Library",
      author: "Matt Haig",
      price: 16.99,
      rating: 4.5,
      image: image,
      category: "Fiction",
    },
    {
      id: 2,
      title: "Atomic Habits",
      author: "James Clear",
      price: 14.99,
      rating: 4.8,
      image: photoo,
      category: "Self-Help",
    },
    {
      id: 3,
      title: "The Song of Achilles",
      author: "Madeline Miller",
      price: 15.99,
      rating: 4.7,
      image: image,
      category: "Historical Fiction",
    },
    {
      id: 4,
      title: "Educated",
      author: "Tara Westover",
      price: 13.99,
      rating: 4.6,
      image: photoo,
      category: "Memoir",
    },
    {
      id: 5,
      title: "The Silent Patient",
      author: "Alex Michaelides",
      price: 12.99,
      rating: 4.3,
      image: image,
      category: "Thriller",
    },
    {
      id: 6,
      title: "Where the Crawdads Sing",
      author: "Delia Owens",
      price: 15.49,
      rating: 4.7,
      image: photoo,
      category: "Fiction",
    },
  ];






function Featurebooks(){
   

    return(
        <>
        <div className="featurebooks">
            <div className="container">

                    <div className="feat-title">
                        <h3>Feature Books</h3>
                    </div>

                <div className="feat-cards">
                {featuredBooks.map((ee)=>(
                           <div className="feat-card1">

                           <div className="feat-image">
                            <img src={ee.image} alt='non' />
                           </div>
                           
                           <div className='feat-data'>
                               <div className='feat-texts'>
                                   <Link className='feat-link' to='#'>{ee.title}</Link>
                               <p>{ee.author}</p>
                               </div>
                               <div className='feat-icon'>
                               <Star className="fe-icon" />
                               <p>{ee.rating}</p>
                               </div>
                           
                               <div className='feat-button'>
                                   <p>{ee.price}</p>
                                   <button>Add to cart</button>
                               </div>
                               
                           </div>
                           
                               </div>
                ))}

                </div>

                <div className='go-search'>
                <Link to='/search' className='button'>Go To Search</Link>

                   
                </div>
            </div>
        </div>
        </>
    )
}


export default Featurebooks;