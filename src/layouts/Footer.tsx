import type { CSSProperties } from "react";

export const Footer = () => {
    return (
        <footer style={styles.footer}>
            <p>&copy; 2026 My App. All rights reserved.</p>
        </footer>
    );
};

const styles: Record<string, CSSProperties> = {
    footer: {
        padding: "1rem",
        textAlign: "center",
        backgroundColor: "#f4f4f4",
        borderTop: "1px solid #ddd",
        marginTop: "auto",
    },
};
