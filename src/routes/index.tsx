import { createBrowserRouter, Navigate } from "react-router-dom";
import guestRouter from "./guest";
import protectedRouter from "./protected";

const router = createBrowserRouter([
    {
        path: "/",
        element: <Navigate to="/dashboard" replace />, // Default redirect, protected route will allow/block
    },
    ...guestRouter.children!, // Use spread for guest layout children if you want them at top level? 
    // Wait, guestRouter has an element <GuestLayout>. 
    // If I put guestRouter in the array, it defines a route branch.
    guestRouter,
    protectedRouter,
    {
        path: "*",
        element: <Navigate to="/dashboard" replace />,
    }
]);

export default router;
