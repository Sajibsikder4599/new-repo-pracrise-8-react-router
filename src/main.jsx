import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from 'react-router/dom'
import { createBrowserRouter } from 'react-router'
import Contract from './components/Contract/Contract.jsx'
import About from './components/About/About.jsx'
import RootLayout from './components/Layout/RootLayout.jsx'
import PlantsDetails from './components/PlantsDetails/PlantsDetails.jsx'
import axios from 'axios'
import LoaderSpiner from './components/LoaderSpiner/LoaderSpiner.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement:<LoaderSpiner></LoaderSpiner>,
    children: [
      {
        path: "/contract",
        element: <Contract></Contract>,
      },

      {
        index: true,

        element: <App />,

        loader: () => fetch("https://openapi.programming-hero.com/api/plants"),
      },
      {
        path: "/home",
        element: <App />,
      },

      {
        path: "/about",
        Component: About,
        // element: <About></About>,
      },
      {
        path: "/loader",
        Component: LoaderSpiner,
        // element: <About></About>,
      },

      {
        path: "/plant-details/:id",
        Component: PlantsDetails,
        loader: ({ params }) =>
          axios.get(
            `https://openapi.programming-hero.com/api/plant/${params.id}`
          ),
        // element: <About></About>,
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
