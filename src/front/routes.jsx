// Import necessary components and functions from react-router-dom.
import React from "react";
import {
    createBrowserRouter,
    createRoutesFromElements,
    Route,
} from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import { BackendURL } from "./components/BackendURL";

import { Home } from "./pages/Home";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import CreateRecipe from "./pages/CreateRecipe";
import Recipes from "./pages/Recipes";
import SingleRecipe from "./pages/SingleRecipe";
import Layout from "./pages/Layout";
import { AuthProvider } from "./contexts/AuthContext";

const AppRoutes = () => {
    const basename = process.env.BASENAME || "";

    if(!process.env.BACKEND_URL || process.env.BACKEND_URL == "") return <BackendURL/ >;

    return (
        <div>
            <BrowserRouter basename={basename}>
                <AuthProvider>
                    <ScrollToTop>
                        <Routes>
                          <Route element={<Layout />}>
                            {/* Root Route: All navigation will start from here. */}
                            <Route path="/" element={<Home />} />

                            {/* Authentication Routes */}
                            <Route path="/login" element={<Login />} />
                            <Route path="/signup" element={<SignUp />} />

                            {/* Recipe Routes */}
                            <Route path="/create-recipe" element={<CreateRecipe />} />
                            <Route path="/recipes" element={<Recipes />} />
                            <Route path="/recipe/:id" element={<SingleRecipe />} />

                            {/* 404 Not Found Route */}
                            <Route path="*" element={<h1>Not found!</h1>} />
                          </Route>
                        </Routes>
                    </ScrollToTop>
                </AuthProvider>
            </BrowserRouter>
        </div>
    );
};

export default AppRoutes;