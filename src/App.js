import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Basic from "./pages/Basic";
import Framework from "./pages/Frameworks";
import Tasks from "./pages/task/Tasks";
import { useContext } from "react";
import Data from "./context/Data";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import Error404 from "./pages/Error404"
import EditTask from "pages/editTask/EditTask";

const router = createBrowserRouter([
    {
    path: "/Signin",
    element: <SignIn />,
  },
    {
    path: "/Signup",
    element: <SignUp />,
  },
  {
    path: "/",
    element: <Home />,
    errorElement: <Error404/>,
  },
  {
    path: "/Basic",
    element: <Basic />,
  },
  {
    path: "/Frameworks",
    element: <Framework />,
  },
  {
    path: "/Tasks",
    element: <Tasks />,
  },
    {
    path: "*",
    element: <Error404 />,
  },
  {
    path:"/edit-task/:stringId",
    element :<EditTask/>
  }
]);

function App() {
  const { theme } = useContext(Data);

  console.log(theme);

  return (
    <div className={`${theme}`}>
      <RouterProvider router={router} />
    </div>
  );
}

export default App;