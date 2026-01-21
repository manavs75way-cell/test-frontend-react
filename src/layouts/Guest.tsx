import { Outlet, redirect } from "react-router-dom";

// eslint-disable-next-line react-refresh/only-export-components
export const guestLoader = async () => {
    const user = localStorage.getItem("user");
    if (user) {
        const parsedUser = JSON.parse(user);
        if (parsedUser.role === 'admin') {
            return redirect("/dashboard");
        } else {
            return redirect("/page");
        }
    }
    return null;
};

const GuestLayout = () => {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', flexDirection: 'column' }}>
            <h1>Guest Layout</h1>
            <Outlet />
        </div>
    );
};

export default GuestLayout;
