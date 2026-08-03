import "./Input.css";

function Input({
    label,
    type = "text",
    placeholder,
    register,
    name,
    error,
}) {
    return (
        <div className="input-wrapper">

            {label && <label>{label}</label>}

            <input
                type={type}
                placeholder={placeholder}
                {...register(name)}
            />

            {error && (
                <span className="error-text">
                    {error.message}
                </span>
            )}
        </div>
    );
}

export default Input;