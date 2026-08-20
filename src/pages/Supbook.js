
import '../ui/Productdetails.css'
import { Link } from 'react-router-dom';
import { ArrowLeft } from "lucide-react"
import Footer from '../pages/Footer'
function Supbook(props){
    const { ele } = props;
  let authorName = "Author Not Found"
    if (ele.author) {
      if (ele.author && ele.author.length > 0) {
        authorName =ele.author[0];
      }
   
      
    }



    let descriptionText = "No description available.";

if (ele.description) {
  if (typeof ele.description === "object" && ele.description.value) {
    descriptionText = ele.description.value;
  } else if (typeof ele.description === "string") {
    descriptionText = ele.description;
  }
}

let coverUrl = "";
if (ele.covers && ele.covers.length > 0) {
  coverUrl = `https://covers.openlibrary.org/b/id/${ele.covers[0]}-L.jpg`;
} 


 
    return(
        
        <>
        
         <div className="cardDetails">
          <div className='container'>
            <div className='carddet-button'>
            <ArrowLeft size={30} className='arrow' />
          <Link to= '/search' className='back-search'>Back To search</Link>
            </div>
<div className='detaills'>
<div className="cardImage">
<img src={coverUrl} alt=".." />

</div>

<div className="card-detail">

<div className="card-title">
  <h3>Title</h3>
<p>{ele.title}</p>
<hr></hr>
<h3>Author</h3>
<p>{authorName}</p>
<hr></hr>
</div>


<div className="card-desc">
<h3>Description</h3>
<p>{descriptionText }</p>
</div>

<hr></hr>
<div className="card-subject">
  <h3>First-Publish</h3>
  <p>{ele.first_publish_date || "Unknown Date"}</p>
  <p>{ele.price}</p>


</div>
</div>
</div>
</div>
</div>
 <Footer />
        </>
    )
}

export default Supbook;