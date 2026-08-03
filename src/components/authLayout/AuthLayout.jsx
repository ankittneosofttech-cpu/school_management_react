import "./AuthLayout.css";

function AuthLayout({
    title,
    subtitle,
    children,
}) {
    return (
        <div className="auth-container">

            <h1>{title}</h1>

            <div className="auth-card">

                <p>{subtitle}</p>

                {children}

            </div>

        </div>
    );
}

export default AuthLayout;