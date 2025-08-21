import { useSelector } from "react-redux";
import { Video_by_Search1 , Video_by_Search2 } from "../assets/constants";
import { useEffect , useState } from "react";
import VideoCard from "./VideoCard.";

const Video= () => {
  const query = useSelector((state) => state.search.query);
//   console.log( "console.log data", query)

    const[queryText , setqueryText] = useState(query)
    const[videolist , setvideolist] = useState([]);

  const data4 = Video_by_Search1 + query + Video_by_Search2;

    useEffect(()=>{
      const timer = setTimeout(() => {
        fetchdata();
      }, 400);

        return () => {
          clearTimeout(timer)
        }
    } , [query])


    const fetchdata = async() => {
        const res = await fetch(data4);
        const data = await res.json();
        setvideolist(data.items)
        // console.log("videolist", data.items)
    }

  return (
    <div className=" flex flex-col  gap-4 mt-5 mb-5">
      

        {videolist.map((value , index)=>{
            return <VideoCard data={value} key={index}/>
        })}
      
     
    </div>
  );
};

export default Video;
