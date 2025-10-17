import Header from "../components/Header/Header";
import "./AuthLayout.css"

function AuthLayout({ children }) {

    return(       
        <>
        <Header />
        <div className="auth-layout">
            <main className="auth-content">
                { children }
            </main>
        </div>
        </>
    );

}

export default AuthLayout;