
import * as React from "react";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  size?: string;
  variant?: "ghost" | "outline";
};

export function Button({ size, variant, className, ...props }: ButtonProps) {
  return (
    <button
      className={className}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}
