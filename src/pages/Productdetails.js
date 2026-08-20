import '../ui/Productdetails.css'
import { useEffect, useState } from 'react';
import { useParams } from "react-router-dom"
import Supbook from './Supbook';




function Productdetails(){  
 const [book,setbooks]=useState({});
 const params=useParams();
const {id} = params;

useEffect(()=>{
    fetch(`https://openlibrary.org/works/${id}.json`)
    .then((Response)=>Response.json())
    .then((data)=>setbooks(data))
},[id])


  
    return(
        <>
       <Supbook  ele={book}  />
        </>
    )
}

export default Productdetails;