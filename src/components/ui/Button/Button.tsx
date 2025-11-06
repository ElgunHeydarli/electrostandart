import React from "react";

interface ButtonProps {
  className?: string;
  children: React.ReactNode;
  disabled?: boolean | undefined;
  onClick?: () => void;
  style?: React.CSSProperties;
  type?: "button" | "submit" | "reset";
}

const Button: React.FC<ButtonProps> = ({
  className,
  children,
  onClick,
  disabled,
  style,
  type = "button",
}) => {
  return (
    <button
      disabled={disabled}
      className={className}
      style={style}
      onClick={onClick}
      type={type}
    >
      {children}
    </button>
  );
};

export default Button;
