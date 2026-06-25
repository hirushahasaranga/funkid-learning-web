function Button({ children, variant = "primary", onClick, disabled, size = "md" }) {
  return (
    <button
      className={`btn btn--${variant} btn--${size} ${disabled ? "btn--disabled" : ""}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

export default Button;
