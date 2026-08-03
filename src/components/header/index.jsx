import "./Header.css";
import { IoNotificationsOutline } from "react-icons/io5";

function Header({
    type = "dashboard",
    title,
    primaryButton,
    secondaryButton,
    onPrimaryClick,
    onSecondaryClick,
    onLogout
}) {
    return (
        <header className="header">

            {/* Left Side */}
            <div className="header-left">

                {type === "dashboard" ? (
                    <div className="header-left-text">
                        <h5>Learn how to launch faster</h5>
                        <p>
                            Watch our webinar for tips from our experts and get a limited
                            time offer.
                        </p>
                    </div>
                ) : (
                    <div className="header-buttons">

                        {secondaryButton && (
                            <button
                                className="secondary-btn"
                                onClick={onSecondaryClick}
                            >
                                {secondaryButton}
                            </button>
                        )}

                        {primaryButton && (
                            <button
                                className="primary-btn"
                                onClick={onPrimaryClick}
                            >
                                {primaryButton}
                            </button>
                        )}

                    </div>
                )}

            </div>

            {/* Right Side */}

            <div className="header-right">

                <IoNotificationsOutline size={24} />

                <button onClick={onLogout} className={type === "dashboard" ? "logout-btn" :"logout-inactive" }>
                    Log out
                </button>

            </div>

        </header>
    );
}

export default Header;