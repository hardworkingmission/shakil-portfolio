import type { ComponentProps } from "react";
import { cva } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";

const buttonVariants = cva("button");
type ButtonProps = ComponentProps<"button"> & {
  asChild?: boolean;
  variant?: "primary" | "secondary" | "icon";
};

export function Button({
  asChild,
  variant = "secondary",
  className,
  ...props
}: ButtonProps) {
  const Component = asChild ? Slot : "button";
  return (
    <Component
      className={buttonVariants({ className })}
      data-variant={variant}
      {...props}
    />
  );
}
