import "./Button.css";

function Button({
    title,
    type = "button",
    onClick,
    disabled = false,
}) {
    return (
        <button
            className="custom-btn"
            type={type}
            onClick={onClick}
            disabled={disabled}
        >
            {title}
        </button>
    );
}

export default Button;