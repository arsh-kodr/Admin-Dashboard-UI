import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import MainLayout from "../layout/MainLayout";
import Dashboard from "../pages/Dashboard";
import Users from "../pages/Users";
import Products from "../pages/Products"
import Analytics from "../pages/Analytics"
import Settings from "../pages/Settings"

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          index: true,
          element: <Dashboard />,
        },
        {
          path: "users",
          element: <Users />,
        },
        {
          path: "products",
          element: <Products />,
        },
        {
            path: "analytics",
            element: <Analytics />
        },
        {
            path: "settings",
            element : <Settings />
        }
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
