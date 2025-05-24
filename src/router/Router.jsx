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
import PrivateRoute from "../provider/PrivateRoute";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                loader: () => fetch('https://b11a10-server-side-mdsabir07.vercel.app/plants')
                    .then(res => res.json())
                    .catch(err => {
                        console.error("Error fetching plants for All Plants page:", err);
                        return [];
                    }),
                hydrateFallbackElement: <Loader></Loader>,
                Component: Home,
                handle: { title: 'Home - Plant Care Tracker' }
            },
            {
                path: '/addplant',
                element: <PrivateRoute><AddPlant></AddPlant></PrivateRoute>,
                handle: { title: 'Add Plant - Plant Care Tracker' }
            },
            {
                path: '/myplants',
                element: <PrivateRoute><MyPlants /></PrivateRoute>,
                handle: { title: 'My Plant - Plant Care Tracker' }
            },

            {
                path: '/updateplant/:id',
                loader: ({ params }) => fetch(`https://b11a10-server-side-mdsabir07.vercel.app/plants/${params.id}`),
                hydrateFallbackElement: <Loader></Loader>,
                element: <PrivateRoute><UpdatePlant></UpdatePlant></PrivateRoute>,
                handle: { title: 'Update Plant - Plant Care Tracker' }
            },
            {
                path: '/allplants',
                loader: ({ request }) => {
                    const url = new URL(request.url);
                    const sortBy = url.searchParams.get('sortBy'); 
                    const apiUrl = `https://b11a10-server-side-mdsabir07.vercel.app/plants?sortBy=${sortBy || ''}`;

                    return fetch(apiUrl)
                        .then(res => res.json())
                        .catch(err => {
                            console.error("Error fetching plants for All Plants page:", err);
                            return [];
                        });
                },
                hydrateFallbackElement: <Loader></Loader>,
                Component: AllPlants,
                handle: { title: 'All Plants - Plant Care Tracker' }
            },
            {
                path: '/plants/:id',
                loader: ({ params }) => fetch(`https://b11a10-server-side-mdsabir07.vercel.app/plants/${params.id}`)
                    .then(res => res.json())
                    .catch(err => {
                        console.error("Error fetching plants for All Plants page:", err);
                        return [];
                    }),
                hydrateFallbackElement: <Loader></Loader>,
                element: <PrivateRoute><PlantDetails></PlantDetails></PrivateRoute>,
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