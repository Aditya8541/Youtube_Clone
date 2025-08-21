import { Provider } from "react-redux";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Store from "./assets/ReduxStore";
import Body from "./components/Body";
import Mainsec from "./components/Mainsec";
import Watch from "./components/Watch";
import Layout from "./components/Layout";
import Video from "./components/Video";
import WatchVideo from "./components/WatchVideo";

const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,   // 👈 Layout wraps Header + Outlet
    children: [
      {
        path: "/",
        element: <Body />,
        children: [
          {
            path: "/",
            element: <Mainsec />,
          },
          {
            path: "/watch",
            element: <Watch />,
          },

          {
            path:"/video",
            element:<Video/>,
            
          } , 

          {
            path:"/display",
            element:<WatchVideo/>
          }
        ],
      },
    ],
  },
]);

function App() {
  return (
    <Provider store={Store}>
      <RouterProvider router={appRouter} />
    </Provider>
  );
}

export default App;
