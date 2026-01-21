import type { RouteObject } from "react-router-dom";
import { AppLayout } from "@/layouts/AppLayout";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import AdminDashboard from "@/pages/AdminDashboard";
import UserPage from "@/pages/UserPage"; // Assuming named export issues checked earlier, but standard export default works
import ErrorPage from "@/pages/error";

const protectedRouter: RouteObject = {
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />,
    children: [
        {
            element: <AppLayout />,
            children: [
                {
                    path: "/dashboard",
                    element: <AdminDashboard />,
                },
                {
                    path: "/page",
                    element: <UserPage />,
                },
            ],
        },
    ],
};

export default protectedRouter;
