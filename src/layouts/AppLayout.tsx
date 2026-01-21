import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";
import type { CSSProperties } from "react";

export const AppLayout = () => {
    return (
        <div style={styles.container}>
            <Header />
            <main style={styles.main}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

const styles: Record<string, CSSProperties> = {
    container: {
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
    },
    main: {
        flex: 1,
        padding: "2rem",
    },
};
