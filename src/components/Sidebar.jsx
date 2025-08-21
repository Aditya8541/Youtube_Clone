import { useSelector } from "react-redux";
import Store from "../assets/ReduxStore";
import { Link } from "react-router-dom";
const Sidebar = () => {
  const items = useSelector((Store) => Store.cart.isShow);
  

  return (
    <>
      {items && (
        <div className="w-62 h-screen flex flex-col gap-1 sticky top-0">
          <div className="p-4 ">
            <Link to={'/'}>
            <div className="flex h-11 hover:bg-gray-200 cursor-pointer bg-gray-100 items-center gap-4 rounded-xl">
              <p className="ml-3 text-2xl">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-6 h-10 text-black"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
                </svg>
              </p>
              <p className="font-semibold">Home</p>
              
            </div>
            </Link>
             <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-2xl">
                

                ▶︎
              </p>
              <p >Shorts</p>
            </div>
             <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-2xl">
                🎬︎
              </p>
              <p >Subscriptions</p>
            </div>
          </div>

          <div className="h-[2px] bg-gray-100 w-[90%] ml-2"></div>
          <div className="px-4 ">
            <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 🕐︎
              </p>
              <p >History</p>
            </div>

             <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 📂︎
              </p>
              <p >Playlists</p>
            </div>

            <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 📽︎
              </p>
              <p >Your videos</p>
            </div>

            <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 🎞︎
              </p>
              <p >Your movies</p>
            </div>

            <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 📑︎
              </p>
              <p >Your courses</p>
            </div>

            <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 ⏰︎
              </p>
              <p >Watch later</p>
            </div>

            <div className="flex h-11 hover:bg-gray-100 cursor-pointer  items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 👍︎
              </p>
              <p >Liked videos</p>
            </div>

            <div className="flex h-11 hover:bg-gray-100 cursor-pointer mb-4 items-center gap-4 rounded-xl">
              <p className="ml-3 text-xl">
                 📥︎
              </p>
              <p >Downloads</p>
            </div>

            <div className="h-[2px] bg-gray-100 w-[90%] ml-2"></div>
            
          </div>
        </div>
        
      )}
    </>
  );
};

export default Sidebar;
