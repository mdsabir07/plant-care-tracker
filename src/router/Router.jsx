import { createBrowserRouter } from "react-router";
import Root from "../layouts/Root";
import Home from "../pages/Home/Home";
import SignIn from "../pages/Users/SignIn";
import SignUp from "../pages/Users/SignUp";
import AddPlant from "../pages/Plants/AddPlant";
import MyPlants from "../pages/Plants/MyPlants";
import AllPlants from "../pages/Plants/AllPlants";
import UpdatePlant from "../pages/Plants/UpdatePlant";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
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
                Component: AllPlants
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