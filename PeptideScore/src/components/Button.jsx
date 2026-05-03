const Button = ({ type, text, onClick, disabled, className, icon }) => {
  return (
    <>
      {type === "primary" ? (
        <button
          onClick={onClick}
          disabled={disabled}
          className={` ${className || "flex items-center justify-center border border-[#2C2E3E] py-3 px-2.5 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-[#2C2E3E] w-[115px] disabled:opacity-50 disabled:cursor-not-allowed"
            }`}
        >
          {text}
          {icon}
        </button>
      ) : type === "secondary" ? (
        <button
          onClick={onClick}
          disabled={disabled}
          className={`flex items-center justify-center bg-[#2196F3] hover:bg-[#1976D2] py-3 px-9 rounded-lg gap-2.5 font-inter text-xl font-semibold cursor-pointer text-white w-fit disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors ${className || ""
            }`}
        >
          {text}
          {icon}
        </button>
      ) : (
        <button
          onClick={onClick}
          disabled={disabled}
          className={` flex items-center justify-center bg-[#2196F3] hover:bg-[#1976D2] button-shadow py-3 rounded-lg gap-2.5 font-inter text-[16px] font-semibold cursor-pointer text-white w-fit disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors ${className || "px-[30px]"
            }`}
        >
          {text}
          {icon} 
        </button>
      )}
    </>
  );
};

export default Button;
