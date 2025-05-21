import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import SignIn from "../pages/Users/SignIn";
import SignUp from "../pages/Users/SignUp";
import AddPlant from "../pages/Plants/AddPlant";
import MyPlants from "../pages/Plants/MyPlants";
import AllPlants from "../pages/Plants/AllPlants";
import UpdatePlant from "../pages/Plants/UpdatePlant";
import Loader from "../components/Loader/Loader";
import PlantDetails from "../pages/Plants/PlantDetails";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                loader: () => fetch('http://localhost:3000/plants'),
                hydrateFallbackElement: <Loader></Loader>,
                Component: Home
            },
            {
                path: '/addplant',
                Component: AddPlant
            },
            {
                path: '/myplants',
                Component: MyPlants
            },
            {
                path: '/updateplant',
                Component: UpdatePlant
            },
            {
                path: '/allplants',
                loader: () => fetch('http://localhost:3000/plants'),
                hydrateFallbackElement: <Loader></Loader>,
                Component: AllPlants
            },
            {
                path: '/plants/:id',
                loader: ({params}) => fetch(`http://localhost:3000/plants/${params.id}`),
                hydrateFallbackElement: <Loader></Loader>,
                Component: PlantDetails
            },
            {
                path: '/signin',
                Component: SignIn
            },
            {
                path: '/signup',
                Component: SignUp
            }
        ]
    }
])