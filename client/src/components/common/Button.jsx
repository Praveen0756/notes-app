const Button = ({
  children,
  type = "button",
  onClick,
  disabled = false,
  fullWidth = false,
  className = "",
}) => {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`
        ${fullWidth ? "w-full" : "w-auto"}
        inline-flex
        items-center
        justify-center
        bg-blue-600
        hover:bg-blue-700
        text-white
        font-medium
        py-2.5
        px-4
        rounded-lg
        transition
        duration-200
        disabled:opacity-50
        disabled:cursor-not-allowed
        ${className}
      `}
    >
      {children}
    </button>
  );
};

export default Button;
