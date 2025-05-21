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
import Error404 from "../pages/Error404";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                loader: () => fetch('http://localhost:3000/plants'),
                hydrateFallbackElement: <Loader></Loader>,
                Component: Home,
                handle: { title: 'Home - Plant Care Tracker' }
            },
            {
                path: '/addplant',
                Component: AddPlant,
                handle: { title: 'Add Plant - Plant Care Tracker' }
            },
            {
                path: '/myplants',
                Component: MyPlants,
                handle: { title: 'My Plant - Plant Care Tracker' }
            },
            {
                path: '/updateplant',
                Component: UpdatePlant,
                handle: { title: 'Update Plant - Plant Care Tracker' }
            },
            {
                path: '/allplants',
                loader: () => fetch('http://localhost:3000/plants'),
                hydrateFallbackElement: <Loader></Loader>,
                Component: AllPlants,
                handle: { title: 'All Plants - Plant Care Tracker' }
            },
            {
                path: '/plants/:id',
                loader: ({params}) => fetch(`http://localhost:3000/plants/${params.id}`),
                hydrateFallbackElement: <Loader></Loader>,
                Component: PlantDetails,
                handle: { title: 'Plant Details - Plant Care Tracker' }
            },
            {
                path: '/signin',
                Component: SignIn,
                handle: { title: 'Sign In - Plant Care Tracker' }
            },
            {
                path: '/signup',
                Component: SignUp,
                handle: { title: 'Sign Up - Plant Care Tracker' }
            },
            {
                path: '*',
                Component: Error404,
                handle: { title: '404 - Plant Care Tracker' }
            }
        ]
    }
])