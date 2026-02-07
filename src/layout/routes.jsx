import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomeLayout from "../pages/HomeLayout/HomeLayout";
import Home from "../pages/Home/Home";
import Company from "../pages/Company/Company";
import Contacts from "../pages/Contacts/contacts";
import Reviews from "../pages/Reviews/Reviews";
import Technical from "../pages/Technical/Technical";
import Error from "../pages/Error/error";

export default function Layout() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "/company",
          element: <Company />,
        },
        {
          path: "/contacts",
          element: <Contacts />,
        },
        {
          path: "/technical",
          element: <Technical />,
        },
        {
          path: "/reviews",
          element: <Reviews />,
        },
      ],
    },
    {
      path:"*",
      element:<Error/>
    }
  ]);
  return <RouterProvider router={router} />;
}
