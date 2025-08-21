import { useEffect, useState } from "react";
import { YOUTUBE_URL } from "../assets/constants";
import Card from "./Card";
import { Link } from "react-router-dom";
const CardContainer = () =>{
    const[videos , setVideos] = useState([])

    useEffect(() => {
        getVideos();
    } , [])

    // const getVideos = async() => {
    //     const response = await fetch(YOUTUBE_URL)
    //     const data = await response.json()
        
    //     setVideos(data.items)
    // } 

    const getVideos = async () => {
  try {
    const response = await fetch(YOUTUBE_URL);
    const data = await response.json();
    

    // Ensure items exist
    setVideos(data.items || []); 
  } catch (err) {
    console.error("Error fetching videos:", err);
    setVideos([]); 
  }
};

    return (
        <div className="flex flex-wrap gap-12 mt-5">

            {
                videos.map((video , index)=>{
                    return <Link to={'/watch?v=' + video.id} className="flex flex-wrap"   key={index}> <Card data={video}  key={index}/></Link>
                })
            }
            
        </div>
    )
}

export default CardContainer;