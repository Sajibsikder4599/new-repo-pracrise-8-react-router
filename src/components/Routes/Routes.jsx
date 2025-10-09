import { createBrowserRouter } from "react-router";
import App from "../../App";
import Products from "../Pages/Products";
import Home from "../Pages/Home";
import MainLayout from "../Layout/MainLayout";
import ErorElemrnt from "../ErorElement/ErorElemrnt";

import Whistlist from "../Pages/Whistlist";
import AllProducts from "../AllProducts/AllProducts";
import SingleProduct from "../SingleProduct/SingleProduct";
  const router = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout></MainLayout>,
      errorElement: <ErorElemrnt></ErorElemrnt>,
      hydrateFallbackElement: <p>loading...</p>,
      children: [
        {
          path: "/products",
          element: <Products></Products>,
        },

        {
          path: "/home",
          element: <Home></Home>,
          loader: () => fetch("/Futniture.JSON"),
        },

        {
          path: "/whistlist",
          element: <Whistlist></Whistlist>,
        },

        {
          path: "/allproducts",
          element: <AllProducts></AllProducts>,
        },

        {
          path: "/product/:id",
          element: <SingleProduct></SingleProduct>,
        },

        {
          index: true,
          element: <Home></Home>,
        },
      ],
    },
  ]);


 export default router;