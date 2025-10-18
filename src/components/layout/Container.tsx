import type { PropsWithChildren, HTMLAttributes } from "react";

export type ContainerProps = PropsWithChildren<
  HTMLAttributes<HTMLDivElement> & {
    as?: keyof JSX.IntrinsicElements;
  }
>;

const Container = ({
  as: Component = "div",
  children,
  className = "",
  ...rest
}: ContainerProps) => {
  const classes = ["container", className].filter(Boolean).join(" ");

  return (
    <Component className={classes} {...rest}>
      {children}
    </Component>
  );
};

export default Container;
