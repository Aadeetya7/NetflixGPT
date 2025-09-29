import { createBrowserRouter, RouterProvider } from "react-router"
import Login from "../components/Login"
import Browse from "./Browse"
import Error from "./Error"

const Body = () => {
    const approuter = createBrowserRouter([
        {
            path: "/",
            element: <Login />,
            errorElement: <Error />
        },
        {
            path: "/browse",
            element: <Browse />,
            errorElement: <Error />
        }])

    return <RouterProvider router={approuter} />
}

export default Body