import type { CSSProperties } from "react";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "@/store/authSlice";
import type { RootState } from "@/store/store";

export const Header = () => {
    const dispatch = useDispatch();
    const user = useSelector((state: RootState) => state.auth.user);

    return (
        <header style={styles.header}>
            <div>App Logo</div>
            {user && (
                <div style={styles.userSection}>
                    <span>Welcome, {user.email}</span>
                    <button onClick={() => dispatch(logout())} style={styles.button}>
                        Logout
                    </button>
                </div>
            )}
        </header>
    );
};

const styles: Record<string, CSSProperties> = {
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1rem 2rem",
        backgroundColor: "#333",
        color: "#fff",
    },
    userSection: {
        display: "flex",
        gap: "1rem",
        alignItems: "center",
    },
    button: {
        padding: "0.5rem 1rem",
        cursor: "pointer",
    },
};
