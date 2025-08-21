import Mainsec from "./Mainsec";
import Sidebar from "./Sidebar";
import { Outlet } from "react-router-dom";

const Body = () =>{
    return (
        <div className="flex mt-5 gap-4 ">
            <Sidebar/>
            <div  className="flex-1 h-screen overflow-y-auto">
                <Outlet/>
            </div>
            
        </div>
    )
}

export default Body;