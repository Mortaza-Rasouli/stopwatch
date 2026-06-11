export default function Button({ children, variant, ...props }) {
  const baseStyle = `
      flex-1 rounded-xl px-2 py-2 text-sm font-bold
      transition-all duration-300
      hover:scale-105 active:scale-95
      sm:px-4 sm:text-lg
      lg:flex-none lg:px-8 lg:py-3 lg:text-2xl
      disabled:cursor-not-allowed 
      disabled:hover:scale-105 
      disabled:active:scale-105
    `;

  const variants = {
    start:
      "bg-green-600 text-white hover:bg-green-700 disabled:hover:bg-green-700",
    stop: "bg-red-600 text-white hover:bg-red-700 disabled:hover:bg-red-700",
    reset: "bg-gray-500 text-white  hover:bg-gray-600",
  };

  return (
    <>
      <button
        className={`${baseStyle} ${variants[variant] || variants.reset}`}
        {...props}
      >
        {children}
      </button>
    </>
  );
}
