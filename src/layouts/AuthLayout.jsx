import Header from "../components/Header/Header";
import "./AuthLayout.css"

function AuthLayout({ children }) {

    return(       
        <>
        <Header />
        <div className="auth-layout">
            <section className="auth-brand-panel" aria-label="Pro Inversion">
                <div className="auth-brand-content">
                    <span className="auth-brand-mark">PI</span>
                    <span className="auth-brand-eyebrow">Pro Inversion</span>
                    <h2>Decisiones claras para tus finanzas.</h2>
                    <p>Organiza tus inversiones, ahorros y créditos desde un solo lugar.</p>
                    <div className="auth-brand-points">
                        <span><i className="material-symbols-outlined">check_circle</i> Metas siempre visibles</span>
                        <span><i className="material-symbols-outlined">check_circle</i> Control de tus movimientos</span>
                    </div>
                </div>
            </section>
            <main className="auth-content">
                <div className="auth-card">
                    { children }
                </div>
            </main>
        </div>
        </>
    );

}

export default AuthLayout;