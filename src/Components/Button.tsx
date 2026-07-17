import { ButtonHTMLAttributes, ReactNode } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  text: string;
  icon?: ReactNode;
}

const Button = ({ text, icon, ...props }: ButtonProps) => {
  return (
    <button
      className="w-full px-4 rounded-[7px] h-14 bg-[#343434] hover:bg-[#444444] flex items-center justify-center gap-1"
      {...props}
    >
      {icon} {text}
    </button>
  );
};

export default Button;
