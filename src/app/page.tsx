export default function Home() {
    return (
        <main style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "radial-gradient(circle at top, #ffe4ec, #0b0b12)",
            color: "#fff",
            fontFamily: "system-ui"
        }}>
            <div style={{ textAlign: "center" }}>
                <h1 style={{ fontSize: "3rem", fontWeight: 600 }}>
                    Lyra
                </h1>
                <p style={{ opacity: 0.7, marginTop: "1rem" }}>
                    Stardust Interface v0.2
                </p>
            </div>
        </main>
    );
}