import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";

import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MovieDetails from "./pages/MovieDetails";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicOnlyRoute from "./components/PublicOnlyRoute";

import { AuthProvider } from "./auth";

import "./index.css";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,

        children: [
            {
                index: true,
                element: <Home />
            },

            {
                element: <ProtectedRoute />,
                children: [
                    {
                        path: "movies",
                        element: <Movies />
                    },
                    {
                        path: "movies/:id",
                        element: <MovieDetails />
                    }
                ]
            },

            {
                element: <PublicOnlyRoute />,
                children: [
                    {
                        path: "login",
                        element: <Login />
                    }
                ]
            },

            {
                path: "*",
                element: <NotFound />
            }
        ]
    }
]);

const container = document.getElementById("root");

const root = createRoot(container);

root.render(
    <StrictMode>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
    </StrictMode>
);