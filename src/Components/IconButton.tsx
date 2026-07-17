import { ButtonHTMLAttributes } from "react";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
}

const IconButton = ({children, ...props}: IconButtonProps) => {
  return (
    <button {...props} className="hover:bg-[#444444] p-2">
      {children}
    </button>
  )
}

export default IconButton